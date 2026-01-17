import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect, notFound } from "next/navigation"
import { ItemForm } from "@/components/item-form"

export default async function EditItemPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const organizationId = (session.user as any).organizationId

  const [item, locations] = await Promise.all([
    prisma.item.findFirst({
      where: {
        id: params.id,
        organizationId,
      },
    }),
    prisma.location.findMany({
      where: { organizationId },
      orderBy: { name: "asc" },
    }),
  ])

  if (!item) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Edit Item</h1>
        <p className="mt-2 text-muted-foreground">
          Update inventory item details
        </p>
      </div>

      <ItemForm item={item} locations={locations} />
    </div>
  )
}
