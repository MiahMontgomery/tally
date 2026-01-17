import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const session = await requireAuth()
    const orgId = session.user.organizationId

    const activities = await prisma.activity.findMany({
      where: { organizationId: orgId },
      include: {
        user: { select: { email: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 10000,
    })

    const csv = [
      ["Timestamp", "User", "Entity Type", "Action", "Entity ID", "Metadata"].join(","),
      ...activities.map((a) =>
        [
          new Date(a.createdAt).toISOString(),
          `"${(a.user.name || a.user.email).replace(/"/g, '""')}"`,
          a.entityType,
          a.action,
          a.entityId || "",
          `"${JSON.stringify(a.metadata || {}).replace(/"/g, '""')}"`,
        ].join(",")
      ),
    ].join("\n")

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="activity-${new Date().toISOString().split("T")[0]}.csv"`,
      },
    })
  } catch (error) {
    console.error("Error exporting activity:", error)
    return NextResponse.json(
      { error: "Failed to export activity" },
      { status: 500 }
    )
  }
}
