import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect, notFound } from "next/navigation"
import { LocationForm } from "@/components/location-form"

export default async function EditLocationPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const organizationId = (session.user as any).organizationId

  const [location, locations] = await Promise.all([
    prisma.location.findFirst({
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

  if (!location) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Edit Location</h1>
        <p className="mt-2 text-muted-foreground">
          Update location details
        </p>
      </div>

      <LocationForm location={location} locations={locations.filter(l => l.id !== location.id)} />
    </div>
  )
}
