import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { ItemForm } from "@/components/item-form"

export default async function NewItemPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const organizationId = (session.user as any).organizationId

  const locations = await prisma.location.findMany({
    where: { organizationId },
    orderBy: { name: "asc" },
  })

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Add New Item</h1>
        <p className="mt-2 text-muted-foreground">
          Create a new inventory item
        </p>
      </div>

      <ItemForm locations={locations} />
    </div>
  )
}
