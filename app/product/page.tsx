import { Navbar } from "@/components/navbar"

export default function ProductPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground">
                Product Features
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Track inventory, scan barcodes, and prevent losses without ERP complexity.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Loss Prevention</h2>
                  <p className="mt-4 text-muted-foreground">
                    Track items, quantities, and locations. See what's missing, what's expiring, and what needs attention. 
                    Every movement is logged to create proof of what happened.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Item catalog with search and filtering</li>
                    <li>Quantity tracking and updates</li>
                    <li>Status indicators (OK, Low Stock, Attention)</li>
                    <li>Category organization</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Location Management</h2>
                  <p className="mt-4 text-muted-foreground">
                    Organize your warehouse with a flexible location hierarchy. Assign items to specific locations 
                    for quick retrieval and accurate tracking.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Hierarchical location structure (Warehouse → Room → Shelf/Bin)</li>
                    <li>Location assignment for items</li>
                    <li>Location-based inventory views</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Activity Logging & Audit Trails</h2>
                  <p className="mt-4 text-muted-foreground">
                    Complete audit trail of all activities in your system. Every change is logged with timestamp, 
                    user attribution, and detailed context for compliance and accountability.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Immutable activity logs</li>
                    <li>User-attributed actions</li>
                    <li>Timestamped records</li>
                    <li>Detailed change tracking (quantity changes, moves, updates)</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Dashboard & Overview</h2>
                  <p className="mt-4 text-muted-foreground">
                    See what needs attention: low stock, expiring items, and open returns.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Total items count</li>
                    <li>Active locations</li>
                    <li>Low stock alerts</li>
                    <li>Recent activity feed</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Security & Access Control</h2>
                  <p className="mt-4 text-muted-foreground">
                    Enterprise-grade security with organization-based access control and role-based permissions.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Email and password authentication</li>
                    <li>Organization-based multi-tenancy</li>
                    <li>Role-based access control (User, Admin)</li>
                    <li>Secure password reset</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
