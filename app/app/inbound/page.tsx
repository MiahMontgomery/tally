import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { InboundTable } from "@/components/inbound-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function InboundPage() {
  const session = await requireAuth()
  const orgId = session.user.organizationId

  const [planned, recent] = await Promise.all([
    prisma.plannedInbound.findMany({
      where: { organizationId: orgId, status: "PLANNED" },
      orderBy: { expectedDate: "asc" },
    }),
    prisma.movement.findMany({
      where: {
        organizationId: orgId,
        type: "INBOUND",
      },
      take: 50,
      orderBy: { createdAt: "desc" },
      include: {
        item: { select: { name: true } },
        createdByUser: { select: { name: true, email: true } },
      },
    }),
  ])

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Inbound</h1>
          <p className="mt-2 text-muted-foreground">
            See what's coming in and log what actually arrives
          </p>
        </div>
        <Link href="/app/inbound/new">
          <Button className="bg-primary text-primary-foreground">Plan Inbound</Button>
        </Link>
      </div>

      <InboundTable planned={planned} recent={recent} />
    </div>
  )
}
