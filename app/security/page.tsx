import { Navbar } from "@/components/navbar"

export default function SecurityPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground">
                Security & Compliance
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Enterprise-grade security and compliance features designed for organizations that require accountability and data integrity.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Audit Trails</h2>
                  <p className="mt-4 text-muted-foreground">
                    Every action in Tally is logged with complete context. Our immutable audit trail records:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>What action was performed (create, update, delete, move, quantity change)</li>
                    <li>Who performed the action (user attribution)</li>
                    <li>When the action occurred (precise timestamps)</li>
                    <li>What changed (detailed metadata including old and new values)</li>
                  </ul>
                  <p className="mt-4 text-muted-foreground">
                    Every action is logged with timestamp and user attribution for accountability 
                    of all operations for compliance and auditing purposes.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Data Integrity</h2>
                  <p className="mt-4 text-muted-foreground">
                    Tally maintains data integrity through:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Referential integrity with database constraints</li>
                    <li>Transaction-based operations to prevent partial updates</li>
                    <li>Validation at both application and database levels</li>
                    <li>Consistent data models across all operations</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Access Control</h2>
                  <p className="mt-4 text-muted-foreground">
                    Multi-layered access control ensures that only authorized users can access and modify your data:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Organization-based isolation (multi-tenant architecture)</li>
                    <li>Role-based permissions (User, Admin)</li>
                    <li>Secure authentication with password hashing</li>
                    <li>Session management with secure tokens</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Infrastructure Security</h2>
                  <p className="mt-4 text-muted-foreground">
                    Tally is built on secure, industry-standard infrastructure:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Deployed on Vercel with enterprise-grade security</li>
                    <li>PostgreSQL database with encrypted connections</li>
                    <li>HTTPS-only communication</li>
                    <li>Regular security updates and patches</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-foreground">Compliance Ready</h2>
                  <p className="mt-4 text-muted-foreground">
                    Tally's audit trail and data integrity features support compliance requirements for:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    <li>Inventory accountability</li>
                    <li>Operational transparency</li>
                    <li>Historical record keeping</li>
                    <li>User activity monitoring</li>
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
