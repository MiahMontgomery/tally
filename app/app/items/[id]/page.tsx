import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect, notFound } from "next/navigation"
import { ItemForm } from "@/components/item-form"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function EditItemPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await requireAuth()
  const orgId = session.user.organizationId

  const [item, locations, settings] = await Promise.all([
    prisma.item.findFirst({
      where: {
        id: params.id,
        organizationId: orgId,
      },
    }),
    prisma.location.findMany({
      where: { organizationId: orgId },
      orderBy: { name: "asc" },
    }),
    prisma.organizationSettings.findUnique({
      where: { organizationId: orgId },
    }),
  ])

  if (!item) {
    notFound()
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Edit Item</h1>
          <p className="mt-2 text-muted-foreground">
            Update inventory item details
          </p>
        </div>
        {item.barcodeValue && (
          <Link href={`/app/items/${item.id}/label`}>
            <Button variant="outline">Print Label</Button>
          </Link>
        )}
      </div>

      <ItemForm
        item={{
          id: item.id,
          name: item.name,
          category: item.category,
          barcodeValue: item.barcodeValue,
          unitCost: item.unitCost ? parseFloat(item.unitCost.toString()) : null,
          locationId: item.locationId,
          reorderPoint: item.reorderPoint,
        }}
        locations={locations}
        defaultBarcodeMode={settings?.defaultBarcodeMode || "GENERATED"}
      />
    </div>
  )
}
