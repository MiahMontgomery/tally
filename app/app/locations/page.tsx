import { requireAuth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { LocationsTable } from "@/components/locations-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function LocationsPage() {
  const session = await requireAuth()
  const orgId = session.user.organizationId

  const locations = await prisma.location.findMany({
    where: { organizationId: orgId },
    include: {
      parent: { select: { name: true } },
      _count: { select: { items: true, lots: true } },
    },
    orderBy: { name: "asc" },
  })

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Locations</h1>
          <p className="mt-2 text-muted-foreground">
            Manage warehouse locations and hierarchy
          </p>
        </div>
        <Link href="/app/locations/new">
          <Button className="bg-primary text-primary-foreground">Add Location</Button>
        </Link>
      </div>

      <LocationsTable locations={locations} />
    </div>
  )
}
