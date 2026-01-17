import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { TallyLogo } from "@/components/tally-logo"

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-xl font-semibold text-foreground">
              <TallyLogo />
            </Link>
            <div className="flex items-center gap-4">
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
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground">
                Pricing
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Choose the plan that fits your organization
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
              {/* Basic */}
              <div className="border border-border bg-white p-8">
                <h3 className="text-xl font-semibold text-foreground">Basic</h3>
                <div className="mt-4">
                  <span className="text-3xl font-semibold text-foreground">$89</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Up to 1,000 items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Barcode scanning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Label printing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Inbound/Outbound tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Expiry tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>RGA/Returns management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Activity log</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Email support</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/signup">
                    <Button className="w-full bg-primary text-primary-foreground">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Operations */}
              <div className="border-2 border-primary bg-white p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-foreground">Operations</h3>
                  <span className="rounded bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">
                    Popular
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-semibold text-foreground">$179</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Up to 10,000 items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Everything in Basic</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Planned inbound/outbound</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Advanced reporting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>CSV export</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Priority email support</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/signup">
                    <Button className="w-full bg-primary text-primary-foreground">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Enterprise */}
              <div className="border border-border bg-white p-8">
                <h3 className="text-xl font-semibold text-foreground">Enterprise</h3>
                <div className="mt-4">
                  <span className="text-3xl font-semibold text-foreground">Custom</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Unlimited items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Everything in Operations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Custom integrations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Dedicated support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>SLA guarantee</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/signup">
                    <Button className="w-full bg-primary text-primary-foreground">
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
