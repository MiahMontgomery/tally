import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const session = await requireAuth()
    const orgId = session.user.organizationId
    const userId = session.user.id

    const body = await request.json()
    const { name, category, barcodeValue, generateBarcode, unitCost, locationId, reorderPoint } = body

    // Generate barcode if needed
    let finalBarcodeValue = barcodeValue || null
    if (generateBarcode) {
      // Get the highest barcode number for this org
      const lastItem = await prisma.item.findFirst({
        where: {
          organizationId: orgId,
          barcodeValue: { startsWith: "TLY-" },
        },
        orderBy: { barcodeValue: "desc" },
      })

      let nextNumber = 1
      if (lastItem?.barcodeValue) {
        const match = lastItem.barcodeValue.match(/TLY-(\d+)/)
        if (match) {
          nextNumber = parseInt(match[1]) + 1
        }
      }

      finalBarcodeValue = `TLY-${nextNumber.toString().padStart(9, "0")}`
    }

    // Create item
    const item = await prisma.item.create({
      data: {
        organizationId: orgId,
        name,
        category: category || null,
        barcodeValue: finalBarcodeValue,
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
        action: "ITEM_CREATED",
        metadata: {
          itemName: name,
          barcodeValue: finalBarcodeValue,
        },
      },
    })

    return NextResponse.json(item)
  } catch (error: any) {
    console.error("Error creating item:", error)
    return NextResponse.json(
      { error: error.message || "Failed to create item" },
      { status: 500 }
    )
  }
}
