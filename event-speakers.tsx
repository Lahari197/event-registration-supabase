const speakers = [
  {
    name: "Dr. Sarah Chen",
    title: "AI Research Lead, DeepMind",
    initials: "SC",
  },
  {
    name: "Marcus Rivera",
    title: "CTO, Cloudflare",
    initials: "MR",
  },
  {
    name: "Anika Patel",
    title: "VP Engineering, Stripe",
    initials: "AP",
  },
]

export function EventSpeakers() {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
        Featured Speakers
      </h3>
      <div className="flex flex-col gap-3">
        {speakers.map((speaker) => (
          <div
            key={speaker.name}
            className="flex items-center gap-3 rounded-lg bg-card border border-border p-3 shadow-sm"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
              {speaker.initials}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{speaker.name}</p>
              <p className="text-xs text-muted-foreground">{speaker.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
