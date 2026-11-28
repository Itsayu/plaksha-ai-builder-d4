"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { getTheme, teams, teamsAreSample, themes, type Team } from "@/lib/event";
import { easeOut, toneClasses } from "@/lib/motion";
import { Counter } from "./Counter";
import { CtaBand } from "./CtaBand";

export function TeamsView() {
  const [theme, setTheme] = useState<string>("all");
  const [recruiting, setRecruiting] = useState(false);
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teams.filter(
      (t) =>
        (theme === "all" || t.theme === theme) &&
        (!recruiting || (t.lookingFor?.length ?? 0) > 0) &&
        (!q || `${t.name} ${t.college} ${t.idea} ${(t.lookingFor ?? []).join(" ")}`.toLowerCase().includes(q)),
    );
  }, [theme, recruiting, query]);

  const builders = teams.reduce((n, t) => n + t.members.length, 0);

  return (
    <>
    <section className="page-wrap pb-16">
      {teamsAreSample && (
        <p className="mb-8 rounded-2xl bg-sarson/30 px-5 py-4 text-[0.95rem]">
          These are sample teams to show how the page works. Replace them with real registrations in{" "}
          <code className="font-semibold">lib/event.ts</code> and set <code className="font-semibold">teamsAreSample</code> to false.
        </p>
      )}

      <dl className="mb-12 flex flex-wrap gap-x-14 gap-y-6">
        {[
          { label: "teams", value: teams.length },
          { label: "builders", value: builders },
          { label: "teams recruiting", value: teams.filter((t) => t.lookingFor?.length).length },
        ].map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="text-slate">{s.label}</dt>
            <dd className="font-display text-6xl font-extrabold tracking-[-0.04em]">
              <Counter value={s.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mb-10 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <LayoutGroup id="team-filter">
          <div role="tablist" aria-label="Filter by theme" className="flex flex-wrap gap-1 rounded-[1.5rem] bg-surface/70 p-1 ring-1 ring-ink/10">
            {[{ slug: "all", short: "All themes" }, ...themes].map((t) => (
              <button
                key={t.slug}
                role="tab"
                aria-selected={theme === t.slug}
                onClick={() => setTheme(t.slug)}
                className={`relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${theme === t.slug ? "text-paper" : "text-slate hover:text-ink"}`}
              >
                {theme === t.slug && <motion.span layoutId="team-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{t.short}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={recruiting}
            onClick={() => setRecruiting((r) => !r)}
            className="flex items-center gap-3 rounded-full bg-surface/70 py-2 pl-2 pr-4 ring-1 ring-ink/10"
          >
            <span className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${recruiting ? "bg-field" : "bg-ink/15"}`}>
              <motion.span layout className={`size-5 rounded-full bg-paper shadow ${recruiting ? "ml-auto" : ""}`} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
            </span>
            <span className="text-[0.95rem] font-medium">Recruiting</span>
          </button>
          <label className="relative block w-full sm:w-auto">
            <span className="sr-only">Search teams</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search teams or skills"
              className="w-full rounded-full sm:w-64 bg-surface/70 px-5 py-2.5 ring-1 ring-ink/10 placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-field"
            />
          </label>
        </div>
      </div>

      <motion.ul layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((t) => (
            <motion.li
              key={t.name}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: easeOut }}
            >
              <TeamCard team={t} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {shown.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center">
          <p className="font-display text-2xl font-semibold">No teams match those filters</p>
          <button type="button" onClick={() => { setTheme("all"); setRecruiting(false); setQuery(""); }} className="mt-4 font-semibold text-field underline underline-offset-4">
            Clear filters
          </button>
        </motion.div>
      )}

    </section>

    {/* Closing call to action: the site's main band (widens into place, drifting words, magnetic button,
        flush on the footer). One band covers both "add your team" and "looking for a team". */}
    <div className="pt-8">
      <CtaBand
        title="Add your team"
        body="Register in four short steps. No team yet? Sign up solo and we'll help you find teammates."
        button="Start registration"
        bigText="Join the build"
      />
    </div>
    </>
  );
}

function TeamCard({ team }: { team: Team }) {
  const theme = getTheme(team.theme);
  const tone = theme ? toneClasses[theme.tone] : toneClasses.ink;
  const avatarTones = ["bg-field text-white", "bg-sarson text-dark", "bg-ink text-paper", "bg-mist text-ink"];

  return (
    <motion.article whileHover="hover" className="flex h-full flex-col rounded-[1.75rem] bg-surface p-5 sm:p-7 ring-1 ring-ink/10">
      <div className="flex items-center gap-2 text-sm text-slate">
        <span aria-hidden className={`size-2.5 rounded-full ${tone.dot}`} />
        {theme?.short}
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">{team.name}</h3>
      <p className="text-slate">{team.college}</p>
      <p className="mt-4 flex-1 leading-relaxed">{team.idea}</p>

      <div className="mt-6 flex items-center justify-between gap-4">
        <ul className="flex" aria-label={`Members: ${team.members.join(", ")}`}>
          {team.members.map((m, i) => (
            <motion.li
              key={m}
              aria-hidden
              variants={{ hover: { x: i * 6, transition: { type: "spring", stiffness: 400, damping: 20 } } }}
              className={`-ml-2 grid size-10 place-items-center rounded-full font-semibold ring-[3px] ring-surface first:ml-0 ${avatarTones[i % 4]}`}
              title={m}
            >
              {m[0]}
            </motion.li>
          ))}
        </ul>
        <span className="text-sm text-slate">
          {team.members.length} of 4
        </span>
      </div>

      {team.lookingFor && team.lookingFor.length > 0 && (
        <div className="mt-5 border-t border-ink/10 pt-4">
          <p className="mb-2 text-sm text-slate">Looking for</p>
          <ul className="flex flex-wrap gap-2">
            {team.lookingFor.map((r) => (
              <li key={r} className="rounded-full bg-field/10 px-3 py-1 text-sm font-medium text-field">{r}</li>
            ))}
          </ul>
        </div>
      )}
    </motion.article>
  );
}