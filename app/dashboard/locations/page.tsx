import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { LocationsTable } from "@/components/locations-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function LocationsPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const organizationId = (session.user as any).organizationId

  const locations = await prisma.location.findMany({
    where: { organizationId },
    include: {
      parent: {
        select: { name: true },
      },
      _count: {
        select: { items: true },
      },
    },
    orderBy: { name: "asc" },
  })

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Locations</h1>
          <p className="mt-2 text-muted-foreground">
            Manage warehouse locations and hierarchy
          </p>
        </div>
        <Link href="/dashboard/locations/new">
          <Button className="bg-primary text-primary-foreground">Add Location</Button>
        </Link>
      </div>

      <LocationsTable locations={locations} />
    </div>
  )
}
