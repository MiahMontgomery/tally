import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const session = await requireAuth()
    const orgId = session.user.organizationId
    const userId = session.user.id

    const body = await request.json()
    const { type, itemId, lotId, quantity, fromLocationId, toLocationId, counterparty, reference, reason, note } = body

    // Get item to get unit cost
    const item = await prisma.item.findUnique({
      where: { id: itemId },
    })

    if (!item || item.organizationId !== orgId) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 })
    }

    // Create movement
    const movement = await prisma.movement.create({
      data: {
        organizationId: orgId,
        type,
        itemId,
        lotId: lotId || null,
        quantity: parseInt(quantity),
        fromLocationId: fromLocationId || null,
        toLocationId: toLocationId || null,
        counterparty: counterparty || null,
        reference: reference || null,
        reason: reason || null,
        note: note || null,
        unitCostAtTime: item.unitCost,
        createdByUserId: userId,
      },
    })

    // Update lot quantity if applicable
    if (lotId) {
      const lot = await prisma.lot.findUnique({ where: { id: lotId } })
      if (lot) {
        let newQuantity = lot.quantityOnHand
        if (type === "INBOUND") {
          newQuantity += parseInt(quantity)
        } else if (type === "OUTBOUND" || type === "ADJUSTMENT") {
          newQuantity -= parseInt(quantity)
        }
        
        await prisma.lot.update({
          where: { id: lotId },
          data: { quantityOnHand: Math.max(0, newQuantity) },
        })
      }
    }

    // Update item location if moving
    if (type === "MOVE" && toLocationId) {
      await prisma.item.update({
        where: { id: itemId },
        data: { locationId: toLocationId },
      })
    }

    // Log activity
    await prisma.activity.create({
      data: {
        organizationId: orgId,
        userId,
        entityType: "MOVEMENT",
        entityId: movement.id,
        action: `MOVEMENT_${type}`,
        metadata: {
          itemName: item.name,
          quantity,
          type,
        },
      },
    })

    return NextResponse.json(movement)
  } catch (error: any) {
    console.error("Error creating movement:", error)
    return NextResponse.json(
      { error: error.message || "Failed to create movement" },
      { status: 500 }
    )
  }
}
