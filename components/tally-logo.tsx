import { cn } from "@/lib/utils"

interface TallyLogoProps {
  className?: string
}

export function TallyLogo({ className }: TallyLogoProps) {
  return (
    <span className={cn("inline-flex items-baseline", className)}>
      <span>T</span>
      <span>a</span>
      <span className="inline-flex items-baseline gap-[0.05em] mx-[0.02em]">
        <span className="inline-block h-[1.25em] w-[0.1em] bg-current" />
        <span className="inline-block h-[1.25em] w-[0.1em] bg-current" />
      </span>
      <span className="inline-flex items-baseline gap-[0.05em] mx-[0.02em]">
        <span className="inline-block h-[1.25em] w-[0.1em] bg-current" />
        <span className="inline-block h-[1.25em] w-[0.1em] bg-current" />
      </span>
      <span>y</span>
    </span>
  )
}
