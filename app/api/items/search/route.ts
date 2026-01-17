import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const session = await requireAuth()
    const orgId = session.user.organizationId

    const searchParams = request.nextUrl.searchParams
    const barcode = searchParams.get("barcode")

    if (!barcode) {
      return NextResponse.json({ error: "Barcode required" }, { status: 400 })
    }

    const item = await prisma.item.findFirst({
      where: {
        organizationId: orgId,
        barcodeValue: barcode,
      },
      include: {
        location: { select: { name: true } },
      },
    })

    if (!item) {
      return NextResponse.json(null)
    }

    return NextResponse.json(item)
  } catch (error) {
    console.error("Error searching item:", error)
    return NextResponse.json(
      { error: "Failed to search item" },
      { status: 500 }
    )
  }
}
