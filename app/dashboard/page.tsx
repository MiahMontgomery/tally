import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const organizationId = (session.user as any).organizationId

  // Get overview statistics
  const [totalItems, totalLocations, lowStockItems, recentActivities] = await Promise.all([
    prisma.item.count({
      where: { organizationId },
    }),
    prisma.location.count({
      where: { organizationId },
    }),
    prisma.item.count({
      where: {
        organizationId,
        status: { in: ["LOW", "ATTENTION"] },
      },
    }),
    prisma.activity.findMany({
      where: { organizationId },
      take: 10,
      orderBy: { timestamp: "desc" },
      include: {
        user: {
          select: { email: true, name: true },
        },
        item: {
          select: { name: true },
        },
      },
    }),
  ])

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Overview</h1>
        <p className="mt-2 text-muted-foreground">
          Key metrics and recent activity for your organization
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border bg-white p-6">
          <div className="text-sm font-medium text-muted-foreground">Total Items</div>
          <div className="mt-2 text-3xl font-semibold text-foreground">{totalItems}</div>
        </Card>

        <Card className="border border-border bg-white p-6">
          <div className="text-sm font-medium text-muted-foreground">Active Locations</div>
          <div className="mt-2 text-3xl font-semibold text-foreground">{totalLocations}</div>
        </Card>

        <Card className="border border-border bg-white p-6">
          <div className="text-sm font-medium text-muted-foreground">Low Stock Alerts</div>
          <div className="mt-2 text-3xl font-semibold text-foreground">{lowStockItems}</div>
        </Card>

        <Card className="border border-border bg-white p-6">
          <div className="text-sm font-medium text-muted-foreground">Recent Activities</div>
          <div className="mt-2 text-3xl font-semibold text-foreground">{recentActivities.length}</div>
        </Card>
      </div>

      <div className="mt-8">
        <Card className="border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
          <div className="mt-4">
            {recentActivities.length === 0 ? (
              <p className="text-sm text-muted-foreground">No recent activity</p>
            ) : (
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-foreground">
                          {activity.type} {activity.item?.name && `- ${activity.item.name}`}
                        </div>
                        {activity.description && (
                          <div className="mt-1 text-sm text-muted-foreground">
                            {activity.description}
                          </div>
                        )}
                        <div className="mt-1 text-xs text-muted-foreground">
                          by {activity.user.name || activity.user.email} •{" "}
                          {new Date(activity.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
