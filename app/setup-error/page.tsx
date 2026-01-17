import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SetupErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl border border-border bg-white p-8">
        <h1 className="text-2xl font-semibold text-foreground">Setup Required</h1>
        <p className="mt-4 text-muted-foreground">
          Tally requires Supabase configuration to function. Please set up your environment variables.
        </p>

        <div className="mt-6 space-y-4">
          <div className="rounded border border-border bg-muted p-4">
            <h2 className="font-semibold text-foreground mb-2">Required Environment Variables</h2>
            <div className="space-y-2 text-sm">
              <div>
                <code className="text-muted-foreground">NEXT_PUBLIC_SUPABASE_URL</code>
                <p className="text-xs text-muted-foreground mt-1">Your Supabase project URL (e.g., https://xxxxx.supabase.co)</p>
              </div>
              <div>
                <code className="text-muted-foreground">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
                <p className="text-xs text-muted-foreground mt-1">Your Supabase publishable/anon key</p>
              </div>
              <div>
                <code className="text-muted-foreground">DATABASE_URL</code>
                <p className="text-xs text-muted-foreground mt-1">Your PostgreSQL connection string</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Quick Setup (5 minutes)</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">supabase.com</a> and create a free project</li>
              <li>Copy your project URL and anon key from Settings → API</li>
              <li>Add them to your <code className="bg-muted px-1 rounded">.env</code> file</li>
              <li>Copy your database connection string from Settings → Database</li>
              <li>Run <code className="bg-muted px-1 rounded">npx prisma migrate dev</code></li>
              <li>Restart your development server</li>
            </ol>
          </div>

          <div className="mt-6">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
