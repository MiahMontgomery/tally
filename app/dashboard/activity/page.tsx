import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { ActivityTable } from "@/components/activity-table"

export default async function ActivityPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const organizationId = (session.user as any).organizationId

  const activities = await prisma.activity.findMany({
    where: { organizationId },
    include: {
      user: {
        select: { email: true, name: true },
      },
      item: {
        select: { name: true },
      },
    },
    orderBy: { timestamp: "desc" },
    take: 100,
  })

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Activity Log</h1>
        <p className="mt-2 text-muted-foreground">
          Complete audit trail of all system activities
        </p>
      </div>

      <ActivityTable activities={activities} />
    </div>
  )
}
