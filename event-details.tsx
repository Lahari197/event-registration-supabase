import { Calendar, MapPin, Users, Clock } from "lucide-react"

const details = [
  {
    icon: Calendar,
    label: "Date",
    value: "June 15-16, 2026",
  },
  {
    icon: Clock,
    label: "Time",
    value: "9:00 AM - 6:00 PM",
  },
  {
    icon: MapPin,
    label: "Venue",
    value: "The Grand Hall, San Francisco",
  },
  {
    icon: Users,
    label: "Capacity",
    value: "500 Attendees",
  },
]

export function EventDetails() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {details.map((detail) => (
        <div
          key={detail.label}
          className="flex items-start gap-3 rounded-lg bg-card border border-border p-4 shadow-sm"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
            <detail.icon className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{detail.label}</p>
            <p className="text-sm font-medium text-foreground">{detail.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
