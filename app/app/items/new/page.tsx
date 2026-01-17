import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ItemForm } from "@/components/item-form"

export default async function NewItemPage() {
  const session = await requireAuth()
  const orgId = session.user.organizationId

  const locations = await prisma.location.findMany({
    where: { organizationId: orgId },
    orderBy: { name: "asc" },
  })

  const settings = await prisma.organizationSettings.findUnique({
    where: { organizationId: orgId },
  })

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Add New Item</h1>
        <p className="mt-2 text-muted-foreground">
          Create a new inventory item
        </p>
      </div>

      <ItemForm locations={locations} defaultBarcodeMode={settings?.defaultBarcodeMode || "GENERATED"} />
    </div>
  )
}
