import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ItemsTable } from "@/components/items-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function ItemsPage() {
  const session = await requireAuth()
  const orgId = session.user.organizationId

  const items = await prisma.item.findMany({
    where: { organizationId: orgId },
    include: {
      location: { select: { name: true } },
      _count: { select: { lots: true, movements: true } },
    },
    orderBy: { updatedAt: "desc" },
  })

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Items</h1>
          <p className="mt-2 text-muted-foreground">
            Track items, generate barcodes, and see what needs attention
          </p>
        </div>
        <Link href="/app/items/new">
          <Button className="bg-primary text-primary-foreground">Add Item</Button>
        </Link>
      </div>

      <ItemsTable items={items} />
    </div>
  )
}
