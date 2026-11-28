import Link from "next/link";
import { event, organiser } from "@/lib/event";

const groups = [
  { title: "The event", links: [{ href: "/themes", label: "Themes" }, { href: "/schedule", label: "Schedule" }, { href: "/prizes", label: "Prizes" }, { href: "/teams", label: "Teams" }] },
  { title: "People", links: [{ href: "/mentors", label: "Mentors & judges" }, { href: "/sponsors", label: "Sponsors" }, { href: "/community", label: "Community partners" }] },
  { title: "Help", links: [{ href: "/faq", label: "FAQ" }, { href: "/code-of-conduct", label: "Code of conduct" }, { href: "/register", label: "Register" }] },
];

// Stays dark in both themes.
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark text-white/65">
      <div className="page-wrap grid gap-12 py-16 grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-xl font-bold text-white">{event.title}</p>
          <p className="mt-3">{event.dateLabel}</p>
          <p>{event.venue}</p>
          <a href={`mailto:${event.contactEmail}`} className="mt-5 inline-block text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-sarson">
            {event.contactEmail}
          </a>

          <div className="mt-8 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10">
            <p className="text-sm">Organised and managed by</p>
            {organiser.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={organiser.logo} alt={organiser.name} className="mt-2 h-8 w-auto" />
            ) : (
              <p className="mt-1 font-display text-lg font-bold text-white">{organiser.name}</p>
            )}
            {/* <p className="mt-0.5 text-sm">{organiser.role}</p> */}
            {organiser.email && (
              <a href={`mailto:${organiser.email}`} className="mt-2 block break-all text-sm text-white underline decoration-white/30 underline-offset-4 hover:decoration-sarson">
                {organiser.email}
              </a>
            )}
            {organiser.url && (
              <a href={organiser.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-white underline decoration-white/30 underline-offset-4 hover:decoration-sarson">
                Visit {organiser.name}
              </a>
            )}
          </div>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <p className="mb-4 font-semibold text-white">{g.title}</p>
            <ul className="space-y-2.5">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="page-wrap flex flex-col gap-1 border-t border-white/10 py-6 text-sm sm:flex-row sm:justify-between">
        <p>Hosted by {event.host}.</p>
        <p>
          {organiser.line}. &copy; {new Date(event.startsAt).getFullYear()}
        </p>
      </div>
    </footer>
  );
}
