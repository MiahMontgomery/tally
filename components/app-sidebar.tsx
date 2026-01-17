"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  Scan,
  ArrowDownCircle,
  ArrowUpCircle,
  Calendar,
  RotateCcw,
  MapPin,
  Activity,
  Settings,
} from "lucide-react"
import { TallyLogo } from "@/components/tally-logo"

const navItems = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/items", label: "Items", icon: Package },
  { href: "/app/scan", label: "Scan", icon: Scan },
  { href: "/app/inbound", label: "Inbound", icon: ArrowDownCircle },
  { href: "/app/outbound", label: "Outbound", icon: ArrowUpCircle },
  { href: "/app/expiry", label: "Expiry", icon: Calendar },
  { href: "/app/rga", label: "RGA / Returns", icon: RotateCcw },
  { href: "/app/locations", label: "Locations", icon: MapPin },
  { href: "/app/activity", label: "Activity", icon: Activity },
  { href: "/app/settings", label: "Settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-white">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link href="/app" className="text-xl font-semibold text-foreground">
          <TallyLogo />
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== "/app" && pathname?.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
