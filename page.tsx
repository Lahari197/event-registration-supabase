import { EventCountdown } from "@/components/event-countdown"
import { EventDetails } from "@/components/event-details"
import { EventSpeakers } from "@/components/event-speakers"
import { RegistrationForm } from "@/components/registration-form"
import { Zap } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold text-foreground">
              Nexus 2026
            </span>
          </div>
          <a
            href="#register"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Register Now
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Registration Open — 500 Spots Available
              </div>
              <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Where builders shape{" "}
                <span className="text-primary">the future</span>
              </h1>
              <p className="mx-auto mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Two days of talks, workshops, and connections with the people
                building what comes next. San Francisco, June 2026.
              </p>
              <div className="mt-8 flex justify-center">
                <EventCountdown />
              </div>
            </div>
          </div>
        </section>

        {/* Content: Details + Form */}
        <section id="register" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left: Event Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  Event Details
                </h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Join innovators, engineers, and leaders for an immersive
                  experience packed with insights and inspiration.
                </p>
              </div>
              <EventDetails />

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                  What to Expect
                </h3>
                <ul className="space-y-2">
                  {[
                    "20+ technical talks from industry leaders",
                    "Hands-on workshops with cutting-edge tools",
                    "Networking with 500+ builders and makers",
                    "Catered lunch and refreshments both days",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <EventSpeakers />
            </div>

            {/* Right: Registration Form */}
            <div>
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">
                <div className="mb-6">
                  <h2 className="font-display text-xl font-bold text-foreground">
                    Register for Free
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Secure your spot at Nexus 2026. No payment required.
                  </p>
                </div>
                <RegistrationForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-center text-sm text-muted-foreground">
            Nexus 2026 — A community-driven technology conference.
          </p>
        </div>
      </footer>
    </div>
  )
}
