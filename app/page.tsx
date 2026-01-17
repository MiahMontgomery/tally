import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowDownCircle, ArrowUpCircle, Calendar, RotateCcw, CheckCircle2 } from "lucide-react"
import { TallyLogo } from "@/components/tally-logo"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <span className="text-xl font-semibold text-foreground">
                <TallyLogo />
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
                Pricing
              </Link>
              <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">
                Log in
              </Link>
              <Link href="/signup">
                <Button size="sm" className="bg-primary text-primary-foreground">
                  Book demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Stop losing inventory in your warehouse
          </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Tally shows you where money is being lost and gives you proof. Track expiring stock, missed returns, and missing items — without ERP complexity.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="bg-primary text-primary-foreground">
                    Book a demo
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline">
                    Log in
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-b border-border bg-background py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                See where money is lost
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Tally surfaces exceptions: what's expiring, what's missing, what needs attention
              </p>
            </div>
            <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border border-border bg-white p-6">
                <div className="flex items-center gap-3">
                  <ArrowDownCircle className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Inbound</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Receive inventory and log what actually arrives.
                </p>
              </div>
              <div className="border border-border bg-white p-6">
                <div className="flex items-center gap-3">
                  <ArrowUpCircle className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Outbound</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Scan items as they leave the warehouse.
                </p>
              </div>
              <div className="border border-border bg-white p-6">
                <div className="flex items-center gap-3">
                  <Calendar className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Expiry</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  See what will expire before it's wasted.
                </p>
              </div>
              <div className="border border-border bg-white p-6">
                <div className="flex items-center gap-3">
                  <RotateCcw className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">RGA/Returns</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Track returns and make sure credits aren't missed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                How it works
              </h2>
            </div>
            <div className="mx-auto mt-16 max-w-4xl">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <span className="text-xl font-semibold">1</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Label</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Generate barcode labels for anything in your warehouse.
                  </p>
                </div>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <span className="text-xl font-semibold">2</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Scan</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Scan items with a barcode scanner. We can provide you with one.
                  </p>
                </div>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <span className="text-xl font-semibold">3</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Track</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Every movement is logged automatically.
                  </p>
                </div>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <span className="text-xl font-semibold">4</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Report</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    See what's missing, expiring, or costing you money.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section className="border-b border-border bg-background py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                Who it's for
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Built for small warehouses, contractors, distributors, and light manufacturing
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-4xl">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="border border-border bg-white p-6">
                  <h3 className="text-lg font-semibold text-foreground">Small Warehouses</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Track inventory without the complexity of enterprise ERP systems.
                  </p>
                </div>
                <div className="border border-border bg-white p-6">
                  <h3 className="text-lg font-semibold text-foreground">Contractors</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Manage materials and tools across job sites and storage locations.
                  </p>
                </div>
                <div className="border border-border bg-white p-6">
                  <h3 className="text-lg font-semibold text-foreground">Distributors</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Track what comes in, what goes out, and what comes back.
                  </p>
                </div>
                <div className="border border-border bg-white p-6">
                  <h3 className="text-lg font-semibold text-foreground">Light Manufacturing</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Track raw materials, work-in-progress, and finished goods with lot tracking.
                  </p>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-8 max-w-2xl text-center">
              <p className="text-sm text-muted-foreground">
                Not designed for large enterprises, accounting, or full ERP replacement.
              </p>
            </div>
          </div>
        </section>

        {/* ROI */}
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                See where money is lost
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Tally helps you identify and prevent common inventory losses:
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Mis-picks and errors</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Barcode scanning reduces picking errors by 99%. Track every movement to identify where mistakes happen. Mis-picks cause re-ships, rework, and labor waste.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Expired stock</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Get alerts before items expire. Track lot codes to use oldest stock first and reduce waste. A single expired pallet can cost $1,200+.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Missing returns</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Track RGA and return status. Ensure credits are processed and inventory is properly accounted for. Missed RGA credits often exceed $5,000/year.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing CTA */}
        <section className="border-b border-border bg-background py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                Ready to get started?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Book a demo or sign up.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Live setup available for Ontario-based customers.
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="bg-primary text-primary-foreground">
                    Book a demo
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline">
                    View pricing
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                Frequently asked questions
              </h2>
              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Does this replace ERP?
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    No. Tally is focused on warehouse operations and inventory tracking. It works alongside your existing accounting or ERP system. You can export data for integration.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    What barcode scanners work?
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    We can provide you with a barcode scanner that works perfectly with Tally. We support USB and Bluetooth scanners that act as keyboard input devices, and CODE128 barcode format.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Can I print labels?
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Yes. Tally generates barcode labels that you can print on any standard printer or label printer. Labels include the item name, barcode graphic, and human-readable code.
          </p>
        </div>
              </div>
            </div>
        </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Tally. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
                Pricing
              </Link>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
