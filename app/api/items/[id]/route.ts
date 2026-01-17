import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireAuth()
    const orgId = session.user.organizationId
    const resolvedParams = await params

    const item = await prisma.item.findFirst({
      where: {
        id: resolvedParams.id,
        organizationId: orgId,
      },
      include: {
        location: { select: { name: true } },
      },
    })

    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 })
    }

    return NextResponse.json(item)
  } catch (error) {
    console.error("Error fetching item:", error)
    return NextResponse.json(
      { error: "Failed to fetch item" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireAuth()
    const orgId = session.user.organizationId
    const userId = session.user.id
    const resolvedParams = await params

    const body = await request.json()
    const { name, category, barcodeValue, unitCost, locationId, reorderPoint } = body

    // Verify item belongs to organization
    const existingItem = await prisma.item.findFirst({
      where: {
        id: resolvedParams.id,
        organizationId: orgId,
      },
    })

    if (!existingItem) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 })
    }

    // Update item
    const item = await prisma.item.update({
      where: { id: resolvedParams.id },
      data: {
        name,
        category: category || null,
        barcodeValue: barcodeValue || null,
        unitCost: unitCost ? parseFloat(unitCost.toString()) : null,
        locationId: locationId || null,
        reorderPoint: reorderPoint ? parseInt(reorderPoint.toString()) : null,
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        organizationId: orgId,
        userId,
        entityType: "ITEM",
        entityId: item.id,
        action: "ITEM_UPDATED",
        metadata: {
          itemName: name,
        },
      },
    })

    return NextResponse.json(item)
  } catch (error: any) {
    console.error("Error updating item:", error)
    return NextResponse.json(
      { error: error.message || "Failed to update item" },
      { status: 500 }
    )
  }
}
