import { TallyLogo } from "@/components/tally-logo"

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center">
            <a href="/" className="text-xl font-semibold text-foreground">
              <TallyLogo />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-border bg-white py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground">
                Privacy Policy
              </h1>
              <div className="mt-8 prose prose-sm max-w-none">
                <p className="text-muted-foreground">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
                <p className="mt-4 text-muted-foreground">
                  Tally is committed to protecting your privacy. This privacy policy explains how we collect, use, and protect your information.
                </p>
                <h2 className="mt-8 text-2xl font-semibold text-foreground">Information We Collect</h2>
                <p className="mt-4 text-muted-foreground">
                  We collect information that you provide directly to us, including your name, email address, organization name, and inventory data.
                </p>
                <h2 className="mt-8 text-2xl font-semibold text-foreground">How We Use Your Information</h2>
                <p className="mt-4 text-muted-foreground">
                  We use your information to provide, maintain, and improve our services, process transactions, and communicate with you.
                </p>
                <h2 className="mt-8 text-2xl font-semibold text-foreground">Data Security</h2>
                <p className="mt-4 text-muted-foreground">
                  We implement appropriate security measures to protect your data. All data is encrypted in transit and at rest.
                </p>
                <h2 className="mt-8 text-2xl font-semibold text-foreground">Contact Us</h2>
                <p className="mt-4 text-muted-foreground">
                  If you have questions about this privacy policy, please contact us.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
