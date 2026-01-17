import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TallyLogo } from "@/components/tally-logo"

export function Navbar() {
  return (
    <nav className="border-b border-border bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-semibold text-foreground">
              <TallyLogo />
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/product" className="text-sm text-muted-foreground hover:text-foreground">
              Product
            </Link>
            <Link href="/security" className="text-sm text-muted-foreground hover:text-foreground">
              Security & Compliance
            </Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
              Pricing
            </Link>
            <Link href="/login">
              <Button variant="default" size="sm">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
