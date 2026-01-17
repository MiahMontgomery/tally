import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, RotateCcw, DollarSign } from "lucide-react"

export default async function DashboardPage() {
  const session = await requireAuth()
  const orgId = session.user.organizationId

  // Get items low on stock
  const items = await prisma.item.findMany({
    where: { organizationId: orgId },
    include: {
      location: { select: { name: true } },
      lots: {
        where: { quantityOnHand: { gt: 0 } },
        select: { quantityOnHand: true, expiryDate: true },
      },
    },
  })

  const lowStockItems = items.filter((item) => {
    const totalQuantity = item.lots.reduce((sum, lot) => sum + lot.quantityOnHand, 0)
    return item.reorderPoint && totalQuantity <= item.reorderPoint
  })

  // Get expiring soon (next 30 days)
  const expiringSoon = await prisma.lot.findMany({
    where: {
      organizationId: orgId,
      expiryDate: {
        gte: new Date(),
        lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      quantityOnHand: { gt: 0 },
    },
    take: 10,
    orderBy: { expiryDate: "asc" },
    include: {
      item: { select: { name: true, unitCost: true } },
    },
  })

  // Calculate value at risk (expiring items)
  const valueAtRisk = expiringSoon.reduce((sum, lot) => {
    const cost = lot.item.unitCost ? parseFloat(lot.item.unitCost.toString()) : 0
    return sum + cost * lot.quantityOnHand
  }, 0)

  // Get open RGAs
  const openRGAs = await prisma.movement.findMany({
    where: {
      organizationId: orgId,
      type: { in: ["RGA", "RETURN"] },
      rgaStatus: { in: ["OPEN", null] },
    },
    take: 10,
    orderBy: { createdAt: "desc" },
    include: {
      item: { select: { name: true } },
    },
  })

  // Get recent inbound
  const recentInbound = await prisma.movement.findMany({
    where: {
      organizationId: orgId,
      type: "INBOUND",
    },
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      item: { select: { name: true } },
      createdByUser: { select: { name: true, email: true } },
    },
  })

  // Get recent outbound
  const recentOutbound = await prisma.movement.findMany({
    where: {
      organizationId: orgId,
      type: "OUTBOUND",
    },
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      item: { select: { name: true } },
      createdByUser: { select: { name: true, email: true } },
    },
  })

  // Get planned inbound
  const plannedInbound = await prisma.plannedInbound.findMany({
    where: {
      organizationId: orgId,
      status: "PLANNED",
    },
    take: 5,
    orderBy: { expectedDate: "asc" },
  })

  // Get planned outbound
  const plannedOutbound = await prisma.plannedOutbound.findMany({
    where: {
      organizationId: orgId,
      status: "PLANNED",
    },
    take: 5,
    orderBy: { expectedDate: "asc" },
  })

  // Calculate money saved (simplified for now)
  const settings = await prisma.organizationSettings.findUnique({
    where: { organizationId: orgId },
  })

  const daysSinceStart = Math.max(
    1,
    Math.floor(
      (Date.now() - new Date(session.user.organization.createdAt).getTime()) /
        (1000 * 60 * 60 * 24)
    )
  )

  const timeSaved =
    (settings?.avgSearchMinutesSavedPerDay || 10) *
    daysSinceStart *
    ((settings?.hourlyRate || 45) / 60)

  const hasNoData = items.length === 0

  if (hasNoData) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Overview of your warehouse operations
          </p>
        </div>

        <Card className="border border-border bg-white p-12 text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            You have no items yet
          </h2>
          <p className="text-muted-foreground mb-6">
            Add your first item to start tracking inventory
          </p>
          <Link href="/app/items/new">
            <Button className="bg-primary text-primary-foreground">
              Add your first item
            </Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          See what needs attention: expiring stock, missing items, open returns
        </p>
      </div>

      {/* Alerts Row */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Low Stock */}
        <Card className="border border-border bg-white p-6">
          <h2 className="text-lg font-semibold text-foreground mb-2">Items Low on Stock</h2>
          {lowStockItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">No items below reorder point</p>
          ) : (
            <div className="mt-4 space-y-2">
              {lowStockItems.slice(0, 5).map((item) => {
                const totalQty = item.lots.reduce((sum, lot) => sum + lot.quantityOnHand, 0)
                return (
                  <div key={item.id} className="flex items-center justify-between border-b border-border pb-2">
                    <div>
                      <div className="text-sm font-medium text-foreground">{item.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {totalQty} on hand • Reorder at {item.reorderPoint}
                      </div>
                    </div>
                  </div>
                )
              })}
              {lowStockItems.length > 5 && (
                <Link href="/app/items">
                  <Button variant="ghost" size="sm" className="w-full mt-2">
                    View all {lowStockItems.length} items
                  </Button>
                </Link>
              )}
            </div>
          )}
        </Card>

        {/* Expiring Soon */}
        <Card className="border border-border bg-white p-6">
          <h2 className="text-lg font-semibold text-foreground mb-2">Expiring Soon</h2>
          {expiringSoon.length === 0 ? (
            <p className="text-sm text-muted-foreground">No items expiring in next 30 days</p>
          ) : (
            <div className="mt-4 space-y-2">
              {expiringSoon.slice(0, 5).map((lot) => (
                <div key={lot.id} className="flex items-center justify-between border-b border-border pb-2">
                  <div>
                    <div className="text-sm font-medium text-foreground">{lot.item.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Qty: {lot.quantityOnHand} • {lot.lotCode || "No lot code"}
                    </div>
                  </div>
                  {lot.expiryDate && (
                    <div className="text-xs font-medium text-accent-amber">
                      {new Date(lot.expiryDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
              ))}
              {expiringSoon.length > 5 && (
                <Link href="/app/expiry">
                  <Button variant="ghost" size="sm" className="w-full mt-2">
                    View all {expiringSoon.length} lots
                  </Button>
                </Link>
              )}
            </div>
          )}
        </Card>

        {/* Open RGAs */}
        <Card className="border border-border bg-white p-6">
          <h2 className="text-lg font-semibold text-foreground mb-2">Open Returns / RGAs</h2>
          {openRGAs.length === 0 ? (
            <p className="text-sm text-muted-foreground">No open returns or RGAs</p>
          ) : (
            <div className="mt-4 space-y-2">
              {openRGAs.slice(0, 5).map((rga) => (
                <div key={rga.id} className="flex items-center justify-between border-b border-border pb-2">
                  <div>
                    <div className="text-sm font-medium text-foreground">{rga.item.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {rga.reference || "No reference"} • {new Date(rga.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-xs font-medium text-accent-amber">
                    {rga.rgaStatus || "OPEN"}
                  </div>
                </div>
              ))}
              {openRGAs.length > 5 && (
                <Link href="/app/rga">
                  <Button variant="ghost" size="sm" className="w-full mt-2">
                    View all {openRGAs.length} RGAs
                  </Button>
                </Link>
              )}
            </div>
          )}
        </Card>
      </div>

      {/* Value at Risk */}
      {valueAtRisk > 0 && (
        <Card className="mb-8 border border-border bg-white p-6">
          <div className="flex items-center gap-3">
            <DollarSign className="h-6 w-6 text-accent-amber" />
            <div>
              <h2 className="text-lg font-semibold text-foreground">Value at Risk</h2>
              <p className="text-sm text-muted-foreground">
                Money that could be lost if expiring items aren't used
              </p>
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold text-accent-amber">
              ${valueAtRisk.toFixed(2)}
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Coming In */}
        <Card className="border border-border bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Coming In</h2>
            <Link href="/app/inbound">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Planned
              </h3>
              {plannedInbound.length === 0 ? (
                <p className="text-sm text-muted-foreground">No planned inbound</p>
              ) : (
                <div className="space-y-2">
                  {plannedInbound.map((plan) => (
                    <div
                      key={plan.id}
                      className="flex items-center justify-between border-b border-border pb-2"
                    >
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {plan.counterparty}
                        </div>
                        {plan.reference && (
                          <div className="text-xs text-muted-foreground">
                            {plan.reference}
                          </div>
                        )}
                      </div>
                      {plan.expectedDate && (
                        <div className="text-xs text-muted-foreground">
                          {new Date(plan.expectedDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Recent
              </h3>
              {recentInbound.length === 0 ? (
                <p className="text-sm text-muted-foreground">No recent inbound</p>
              ) : (
                <div className="space-y-2">
                  {recentInbound.map((movement) => (
                    <div
                      key={movement.id}
                      className="flex items-center justify-between border-b border-border pb-2"
                    >
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {movement.item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Qty: {movement.quantity} •{" "}
                          {new Date(movement.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Going Out */}
        <Card className="border border-border bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Going Out</h2>
            <Link href="/app/outbound">
              <Button variant="ghost" size="sm">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Planned
              </h3>
              {plannedOutbound.length === 0 ? (
                <p className="text-sm text-muted-foreground">No planned outbound</p>
              ) : (
                <div className="space-y-2">
                  {plannedOutbound.map((plan) => (
                    <div
                      key={plan.id}
                      className="flex items-center justify-between border-b border-border pb-2"
                    >
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {plan.counterparty}
                        </div>
                        {plan.reference && (
                          <div className="text-xs text-muted-foreground">
                            {plan.reference}
                          </div>
                        )}
                      </div>
                      {plan.expectedDate && (
                        <div className="text-xs text-muted-foreground">
                          {new Date(plan.expectedDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Recent
              </h3>
              {recentOutbound.length === 0 ? (
                <p className="text-sm text-muted-foreground">No recent outbound</p>
              ) : (
                <div className="space-y-2">
                  {recentOutbound.map((movement) => (
                    <div
                      key={movement.id}
                      className="flex items-center justify-between border-b border-border pb-2"
                    >
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {movement.item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Qty: {movement.quantity} •{" "}
                          {new Date(movement.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>

      </div>
    </div>
  )
}
