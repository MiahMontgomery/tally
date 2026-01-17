import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { InventoryTable } from "@/components/inventory-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function InventoryPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const organizationId = (session.user as any).organizationId

  const items = await prisma.item.findMany({
    where: { organizationId },
    include: {
      location: {
        select: { name: true },
      },
    },
    orderBy: { updatedAt: "desc" },
  })

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Inventory</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your inventory items, quantities, and locations
          </p>
        </div>
        <Link href="/dashboard/inventory/new">
          <Button className="bg-primary text-primary-foreground">Add Item</Button>
        </Link>
      </div>

      <InventoryTable items={items} />
    </div>
  )
}
