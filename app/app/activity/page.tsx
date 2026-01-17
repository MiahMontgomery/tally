import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ActivityTable } from "@/components/activity-table"
import { Button } from "@/components/ui/button"

export default async function ActivityPage() {
  const session = await requireAuth()
  const orgId = session.user.organizationId

  const activities = await prisma.activity.findMany({
    where: { organizationId: orgId },
    include: {
      user: { select: { email: true, name: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 500,
  })

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Activity Log</h1>
          <p className="mt-2 text-muted-foreground">
            Complete audit trail of all system activities
          </p>
        </div>
        <form action="/api/activity/export" method="GET">
          <Button type="submit" variant="outline">
            Export CSV
          </Button>
        </form>
      </div>

      <ActivityTable activities={activities} />
    </div>
  )
}
