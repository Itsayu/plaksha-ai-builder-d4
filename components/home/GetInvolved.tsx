import Link from "next/link";

const ways = [
  { href: "/mentors", title: "Mentor or judge", detail: "Help teams get unstuck on the day, or sit on a theme panel." },
  { href: "/sponsors", title: "Sponsor", detail: "Fund prizes, offer credits, and meet builders using your tools." },
  { href: "/community", title: "Community partner", detail: "Help us reach students and builders across the region." },
];

export function GetInvolved() {
  return (
    <section className="border-t border-ink/10">
      <div className="page-wrap py-20 sm:py-24">
        <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Not building? Get involved</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {ways.map((w) => (
            <li key={w.href}>
              <Link
                href={w.href}
                className="group flex h-full flex-col justify-between gap-6 rounded-[1.5rem] p-5 sm:p-7 ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.04]"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{w.detail}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-semibold">
                  Find out more
                  <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
