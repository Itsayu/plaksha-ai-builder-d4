"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { event, judges, judgingCriteria, mentors, organiser, type Person } from "@/lib/event";
import { FadeImage } from "./FadeImage";
import { CtaBand } from "./CtaBand";
import { easeOut } from "@/lib/motion";

const tabs = [
  { id: "mentors", label: "Mentors", people: mentors, intro: "Mentors move between tables all day, helping teams get unstuck and sharpen their demo." },
  { id: "judges", label: "Judges", people: judges, intro: "Each theme has its own panel. Judges see every shortlisted demo live." },
] as const;

export function People() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("mentors");
  const active = tabs.find((t) => t.id === tab)!;

  return (
    <>
      <section className="page-wrap pb-24">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <LayoutGroup id="people-tabs">
            <div role="tablist" aria-label="Mentors or judges" className="flex gap-1 rounded-full bg-surface/70 p-1 ring-1 ring-ink/10">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative rounded-full px-5 py-2.5 font-semibold transition-colors sm:px-6 ${tab === t.id ? "text-paper" : "text-slate hover:text-ink"}`}
                >
                  {tab === t.id && <motion.span layoutId="people-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">
                    {t.label} <span className="tabular opacity-60">{t.people.length}</span>
                  </span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <AnimatePresence mode="wait">
            <motion.p key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="max-w-md text-slate">
              {active.intro}
            </motion.p>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul key={tab} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" initial="hidden" animate="show" exit="hidden"
            variants={{ show: { transition: { staggerChildren: 0.06 } }, hidden: { transition: { staggerChildren: 0.02, staggerDirection: -1 } } }}
          >
            {active.people.map((p, i) => (
              <motion.li
                key={`${tab}-${i}`}
                variants={{ hidden: { opacity: 0, y: 30, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easeOut } } }}
              >
                <PersonCard person={p} index={i} />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </section>

      <section className="border-y border-ink/10 bg-surface/50">
        <div className="page-wrap grid gap-14 py-24 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-5xl">How projects are scored</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-slate">The same four criteria apply in every theme. Judges score each shortlisted demo out of 100.</p>
          </div>
          <ul className="space-y-7">
            {judgingCriteria.map((c, i) => (
              <li key={c.title}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold">{c.title}</h3>
                  <span className="font-display text-2xl font-bold tabular">{c.weight}%</span>
                </div>
                <p className="mt-1 text-slate">{c.detail}</p>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-ink/10">
                  <motion.div
                    className="h-full rounded-full bg-field"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${c.weight * 2.5}%` }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 1.1, ease: easeOut, delay: i * 0.1 }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing call to action: the site's main band (widens into place, drifting words, magnetic button,
          flush on the footer), kept short like the sponsors and partners pages. */}
      <div className="pt-24">
        <CtaBand
          title="Want to mentor or judge?"
          body={`If you build with AI, give a few hours on the day. ${organiser.name} will get back to you with details.`}
          href={`mailto:${event.contactEmail}?subject=Mentoring at the AI Builders Challenge`}
          button="Get in touch"
          note={event.contactEmail}
          bigText="Share what you know"
        />
      </div>
    </>
  );
}

function PersonCard({ person, index }: { person: Person; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const announced = Boolean(person.name);
  const initials = person.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  const bg = ["bg-field text-white", "bg-sarson text-dark", "bg-ink text-paper"][index % 3];

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
      aria-label={announced ? `${person.name}, ${person.role}, ${person.org}. Expertise: ${person.expertise}` : `To be announced. Expertise: ${person.expertise}`}
      className="block w-full text-left [perspective:1000px]"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4]"
      >
        {/* front */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.75rem] bg-surface ring-1 ring-ink/10 [backface-visibility:hidden]">
          <div className={`relative flex flex-1 items-center justify-center overflow-hidden ${bg}`}>
            {person.photo ? (
              <FadeImage src={person.photo} alt="" wrapperClassName="absolute inset-0" className="size-full object-cover" />
            ) : announced ? (
              <span className="font-display text-6xl font-extrabold">{initials}</span>
            ) : (
              <>
                <motion.span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgb(255_255_255/0.25)_50%,transparent_70%)]"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                />
                <span className="font-display text-7xl font-extrabold opacity-90">?</span>
              </>
            )}
          </div>
          <div className="p-5">
            <p className="font-display text-lg font-semibold leading-tight">{announced ? person.name : "Announcing soon"}</p>
            <p className="mt-1 text-sm text-slate">{announced ? `${person.role}, ${person.org}` : person.expertise}</p>
          </div>
        </div>

        {/* back */}
        <div className={`absolute inset-0 flex flex-col justify-between rounded-[1.75rem] p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] ${bg}`}>
          <p className="text-sm opacity-75">{announced ? "Ask them about" : "We're inviting someone in"}</p>
          <p className="font-display text-2xl font-bold leading-tight">{person.expertise}</p>
          {person.link ? (
            <a href={person.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="font-semibold underline underline-offset-4">
              Profile
            </a>
          ) : (
            <span className="text-sm opacity-75">{announced ? person.org : "Names announced before registration closes"}</span>
          )}
        </div>
      </motion.div>
    </div>
  );
}