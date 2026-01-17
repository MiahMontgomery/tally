import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const userId = session.user.id
    const body = await request.json()

    // Verify location belongs to organization
    const existingLocation = await prisma.location.findFirst({
      where: {
        id: params.id,
        organizationId,
      },
    })

    if (!existingLocation) {
      return NextResponse.json({ error: "Location not found" }, { status: 404 })
    }

    const { name, parentId } = body

    // Update location
    const location = await prisma.location.update({
      where: { id: params.id },
      data: {
        name,
        parentId: parentId || null,
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        type: "UPDATE",
        userId,
        description: `Updated location: ${name}`,
        organizationId,
      },
    })

    return NextResponse.json(location)
  } catch (error) {
    console.error("Error updating location:", error)
    return NextResponse.json(
      { error: "Failed to update location" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireAuth()
    const organizationId = session.user.organizationId
    const userId = session.user.id

    // Verify location belongs to organization
    const existingLocation = await prisma.location.findFirst({
      where: {
        id: params.id,
        organizationId,
      },
    })

    if (!existingLocation) {
      return NextResponse.json({ error: "Location not found" }, { status: 404 })
    }

    // Check if location has items
    const itemCount = await prisma.item.count({
      where: { locationId: params.id },
    })

    if (itemCount > 0) {
      return NextResponse.json(
        { error: "Cannot delete location with assigned items" },
        { status: 400 }
      )
    }

    // Log activity before deletion
    await prisma.activity.create({
      data: {
        type: "DELETE",
        userId,
        description: `Deleted location: ${existingLocation.name}`,
        organizationId,
      },
    })

    // Delete location
    await prisma.location.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting location:", error)
    return NextResponse.json(
      { error: "Failed to delete location" },
      { status: 500 }
    )
  }
}
