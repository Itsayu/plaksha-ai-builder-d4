"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { event, themes } from "@/lib/event";
import { easeOut, toneClasses } from "@/lib/motion";

type Member = { name: string; email: string };
type Form = {
  teamName: string;
  size: number;
  findTeam: boolean;
  lead: { name: string; email: string; phone: string; college: string };
  members: Member[];
  theme: string;
  idea: string;
};

const steps = [
  { name: "Team", question: "What's your team called?" },
  { name: "People", question: "Who's on the team?" },
  { name: "Theme", question: "Which theme are you entering?" },
  { name: "Review", question: "Everything look right?" },
] as const;

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const join = (...parts: string[]) => parts.map((p) => p.trim()).filter(Boolean).join(", ");

// The registration form, one question per step, with a live preview of the team's card
// (as it will appear on the Teams page) beside it on desktop.
export function RegisterForm() {
  const params = useSearchParams();
  const initialTheme = themes.some((t) => t.slug === params.get("theme")) ? (params.get("theme") as string) : "";

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const shake = useAnimationControls();
  const [form, setForm] = useState<Form>({
    teamName: "",
    size: 2,
    findTeam: false,
    lead: { name: "", email: "", phone: "", college: "" },
    members: [{ name: "", email: "" }],
    theme: initialTheme,
    idea: "",
  });

  const setSize = (size: number) =>
    setForm((f) => ({
      ...f,
      size,
      members: Array.from({ length: size - 1 }, (_, i) => f.members[i] ?? { name: "", email: "" }),
    }));

  const setLead = (patch: Partial<Form["lead"]>) => setForm((f) => ({ ...f, lead: { ...f.lead, ...patch } }));
  const setMember = (i: number, patch: Partial<Member>) =>
    setForm((f) => ({ ...f, members: f.members.map((m, j) => (j === i ? { ...m, ...patch } : m)) }));

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0 && !form.teamName.trim()) e.teamName = "Give your team a name. You can change it later.";
    if (s === 1) {
      if (!form.lead.name.trim()) e.leadName = "Enter your full name.";
      if (!emailOk(form.lead.email)) e.leadEmail = "Enter an email like name@college.edu.";
      if (!form.lead.college.trim()) e.leadCollege = "Enter your college or university.";
      form.members.forEach((m, i) => {
        if (!m.name.trim()) e[`m${i}name`] = "Enter their name.";
        if (!emailOk(m.email)) e[`m${i}email`] = "Enter a valid email.";
      });
    }
    if (s === 2 && !form.theme) e.theme = "Choose a theme. You can switch until registration closes.";
    setErrors(e);
    if (Object.keys(e).length) shake.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.45 } });
    return Object.keys(e).length === 0;
  }

  const go = (to: number) => {
    if (to > step && !validate(step)) return;
    setErrors({});
    setDirection(to > step ? 1 : -1);
    setStep(to);
  };

  async function submit() {
    setStatus("sending");
    try {
      if (event.registerEndpoint) {
        const res = await fetch(event.registerEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 900)); // demo mode
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const last = step === steps.length - 1;
  const theme = themes.find((t) => t.slug === form.theme);

  if (status === "done") {
    return (
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
        <Success team={form.teamName} email={form.lead.email} />
        <div className="hidden lg:block">
          <TeamPreview form={form} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (last) submit();
          else go(step + 1);
        }}
        className="min-w-0 max-w-2xl"
      >
        {/* one slim progress line */}
        <div className="flex items-center gap-4" aria-label={`Step ${step + 1} of ${steps.length}: ${steps[step].name}`}>
          <span className="w-16 text-sm font-semibold">{steps[step].name}</span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
            <motion.div
              className="h-full rounded-full bg-field"
              initial={false}
              animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: easeOut }}
            />
          </div>
          <span className="text-sm tabular text-slate">
            {step + 1}/{steps.length}
          </span>
        </div>

        <motion.div animate={shake} className="mt-12">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={step}
              custom={direction}
              variants={{
                enter: (d: number) => ({ x: d * 40, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d * -40, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: easeOut }}
            >
              <h2 className="font-display text-[clamp(1.9rem,6vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
                {steps[step].question}
              </h2>

              {step === 0 && (
                <div className="mt-10 space-y-10">
                  <Field label="Team name" error={errors.teamName}>
                    <input
                      className={lineInput(errors.teamName, "text-2xl sm:text-3xl")}
                      value={form.teamName}
                      onChange={(e) => setForm({ ...form, teamName: e.target.value })}
                      placeholder="Sarson Labs"
                    />
                  </Field>

                  <div>
                    <p className="text-sm text-slate">How many people, including you?</p>
                    <div className="mt-3 flex gap-2">
                      {[1, 2, 3, 4].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setSize(n)}
                          aria-pressed={form.size === n}
                          className={`relative grid size-12 place-items-center rounded-full font-display text-lg font-bold transition-colors ${
                            form.size === n ? "text-white" : "ring-1 ring-ink/15 hover:ring-ink/40"
                          }`}
                        >
                          {form.size === n && (
                            <motion.span layoutId="size-dot" className="absolute inset-0 rounded-full bg-field" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                          )}
                          <span className="relative">{n}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={form.findTeam}
                    onClick={() => setForm({ ...form, findTeam: !form.findTeam })}
                    className="flex items-center gap-3 text-left"
                  >
                    <span className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${form.findTeam ? "bg-field" : "bg-ink/15"}`}>
                      <motion.span layout className={`size-5 rounded-full bg-paper shadow ${form.findTeam ? "ml-auto" : ""}`} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
                    </span>
                    <span>I&apos;d like help finding more teammates</span>
                  </button>
                </div>
              )}

              {step === 1 && (
                <div className="mt-10 space-y-12">
                  <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                    <Field label="Your full name" error={errors.leadName}>
                      <input autoFocus className={lineInput(errors.leadName)} value={form.lead.name} onChange={(e) => setLead({ name: e.target.value })} autoComplete="name" />
                    </Field>
                    <Field label="Your email" error={errors.leadEmail}>
                      <input type="email" className={lineInput(errors.leadEmail)} value={form.lead.email} onChange={(e) => setLead({ email: e.target.value })} autoComplete="email" />
                    </Field>
                    <Field label="College or university" error={errors.leadCollege}>
                      <input className={lineInput(errors.leadCollege)} value={form.lead.college} onChange={(e) => setLead({ college: e.target.value })} />
                    </Field>
                    <Field label="Phone (optional)">
                      <input type="tel" className={lineInput()} value={form.lead.phone} onChange={(e) => setLead({ phone: e.target.value })} autoComplete="tel" />
                    </Field>
                  </div>

                  <AnimatePresence initial={false}>
                    {form.members.map((m, i) => (
                      <motion.fieldset
                        key={i}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <legend className="font-semibold">Teammate {i + 2}</legend>
                        <div className="mt-4 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                          <Field label="Name" error={errors[`m${i}name`]}>
                            <input className={lineInput(errors[`m${i}name`])} value={m.name} onChange={(e) => setMember(i, { name: e.target.value })} />
                          </Field>
                          <Field label="Email" error={errors[`m${i}email`]}>
                            <input type="email" className={lineInput(errors[`m${i}email`])} value={m.email} onChange={(e) => setMember(i, { email: e.target.value })} />
                          </Field>
                        </div>
                      </motion.fieldset>
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {step === 2 && (
                <div className="mt-10 space-y-10">
                  <div role="radiogroup" aria-label="Theme" className="divide-y divide-ink/10 border-y border-ink/10">
                    {themes.map((t) => {
                      const selected = form.theme === t.slug;
                      return (
                        <button
                          key={t.slug}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setForm({ ...form, theme: t.slug })}
                          className="group flex w-full items-start gap-4 py-5 text-left"
                        >
                          <span
                            aria-hidden
                            className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full ring-2 transition-colors ${selected ? "ring-field" : "ring-ink/25 group-hover:ring-ink/50"}`}
                          >
                            <AnimatePresence>
                              {selected && (
                                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="size-2.5 rounded-full bg-field" />
                              )}
                            </AnimatePresence>
                          </span>
                          <span>
                            <span className={`block font-display text-xl font-semibold leading-snug transition-colors ${selected ? "text-ink" : "text-ink/80"}`}>{t.title}</span>
                            <span className="mt-1 block text-[0.95rem] text-slate">{t.summary}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.theme && <p className="font-medium text-red-700">{errors.theme}</p>}
                  <Field label="Your idea in a sentence (optional, you can change it on the day)">
                    <textarea rows={2} className={`${lineInput()} resize-none`} value={form.idea} onChange={(e) => setForm({ ...form, idea: e.target.value })} />
                  </Field>
                </div>
              )}

              {step === 3 && (
                <div className="mt-8">
                  <dl className="divide-y divide-ink/10 border-y border-ink/10">
                    <Row label="Team" value={`${form.teamName}, ${form.size} ${form.size === 1 ? "person" : "people"}${form.findTeam ? ", looking for teammates" : ""}`} onEdit={() => go(0)} />
                    <Row label="You" value={join(form.lead.name, form.lead.email, form.lead.college)} onEdit={() => go(1)} />
                    {form.members.map((m, i) => (
                      <Row key={i} label={`Teammate ${i + 2}`} value={join(m.name, m.email)} onEdit={() => go(1)} />
                    ))}
                    <Row label="Theme" value={theme?.title ?? ""} onEdit={() => go(2)} />
                    {form.idea && <Row label="Idea" value={form.idea} onEdit={() => go(2)} />}
                  </dl>
                  {status === "error" && (
                    <p className="mt-6 text-red-700">
                      Registration didn&apos;t go through. Check your connection and try again, or email {event.contactEmail}.
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex items-center gap-6">
          <motion.button
            type="submit"
            disabled={status === "sending"}
            whileTap={{ scale: 0.96 }}
            className={`rounded-full px-8 py-4 font-semibold transition-colors disabled:opacity-80 ${
              last ? "bg-field text-white hover:bg-ink hover:text-paper" : "bg-ink text-paper hover:bg-field hover:text-white"
            }`}
          >
            {status === "sending" ? (
              <span className="inline-flex items-center gap-2">
                <motion.span className="size-4 rounded-full border-2 border-current/40 border-t-current" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} />
                Registering
              </span>
            ) : last ? (
              "Register team"
            ) : (
              "Continue"
            )}
          </motion.button>
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="font-semibold text-slate hover:text-ink">
              Back
            </button>
          )}
        </div>

        {!event.registerEndpoint && (
          <p className="mt-10 text-sm text-slate">
            Demo mode: nothing is sent yet. Set <code className="font-semibold text-ink">registerEndpoint</code> in{" "}
            <code className="font-semibold text-ink">lib/event.ts</code> to go live.
          </p>
        )}
      </form>

      <div className="hidden lg:block">
        <div className="sticky top-28">
          <TeamPreview form={form} />
        </div>
      </div>
    </div>
  );
}

// The team's card as it will appear on the Teams page, filling in as the form is completed.
function TeamPreview({ form }: { form: Form }) {
  const theme = themes.find((t) => t.slug === form.theme);
  const people = [form.lead.name, ...form.members.map((m) => m.name)];
  const tones = ["bg-field text-white", "bg-sarson text-dark", "bg-ink text-paper", "bg-mist text-ink"];

  return (
    <div>
      <p className="mb-3 text-sm text-slate">How your team will appear on the Teams page</p>
      <motion.article layout className="rounded-[1.75rem] bg-surface p-7 ring-1 ring-ink/10">
        <div className="flex items-center gap-2 text-sm text-slate">
          <motion.span layout aria-hidden className={`size-2.5 rounded-full ${theme ? toneClasses[theme.tone].dot : "bg-mist"}`} />
          {theme ? theme.short : "No theme yet"}
        </div>
        <h3 className={`mt-4 font-display text-2xl font-bold tracking-[-0.02em] [overflow-wrap:anywhere] ${form.teamName ? "" : "text-mist"}`}>
          {form.teamName || "Your team"}
        </h3>
        <p className={`[overflow-wrap:anywhere] ${form.lead.college ? "text-slate" : "text-mist"}`}>{form.lead.college || "Your college"}</p>
        <p className={`mt-4 leading-relaxed [overflow-wrap:anywhere] ${form.idea ? "" : "text-mist"}`}>{form.idea || "Your idea goes here."}</p>

        <div className="mt-6 flex items-center justify-between gap-4">
          <ul className="flex" aria-label="Team members">
            <AnimatePresence initial={false}>
              {people.map((name, i) => (
                <motion.li
                  key={i}
                  layout
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className={`-ml-2 grid size-10 place-items-center rounded-full font-semibold ring-[3px] ring-surface first:ml-0 ${
                    name.trim() ? tones[i % 4] : "bg-paper text-slate outline-dashed outline-1 -outline-offset-4 outline-ink/30"
                  }`}
                >
                  {name.trim() ? name.trim()[0].toUpperCase() : "+"}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <span className="text-sm text-slate">{form.size} of 4</span>
        </div>

        <AnimatePresence initial={false}>
          {form.findTeam && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mt-5 border-t border-ink/10 pt-4">
                <span className="rounded-full bg-field/10 px-3 py-1 text-sm font-medium text-field-text">Looking for teammates</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </div>
  );
}

// Underline-only inputs: lighter than boxed fields, so the form doesn't read as a stack of boxes.
const lineInput = (error?: string, size = "text-lg") =>
  `line-input w-full rounded-none border-0 border-b-2 bg-transparent px-0 py-2.5 font-medium ${size} transition-colors placeholder:text-mist focus:outline-none focus-visible:outline-none ${
    error ? "border-red-600" : "border-ink/15 hover:border-ink/30 focus:border-field"
  }`;

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm text-slate">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 block text-[0.9rem] font-medium text-red-700">
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function Row({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 sm:gap-6">
      <div className="min-w-0 flex-1">
        <dt className="text-sm text-slate">{label}</dt>
        <dd className="mt-0.5 font-medium [overflow-wrap:anywhere]">{value}</dd>
      </div>
      <button type="button" onClick={onEdit} className="shrink-0 text-sm font-semibold text-field-text hover:underline">
        Edit
      </button>
    </div>
  );
}

function Success({ team, email }: { team: string; email: string }) {
  const particles = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    return { x: Math.cos(angle) * (90 + (i % 3) * 26), y: Math.sin(angle) * (90 + (i % 3) * 26), c: ["var(--color-field)", "var(--color-sarson)", "var(--color-ink)"][i % 3] };
  });

  return (
    <div className="min-w-0 max-w-2xl">
      <div className="relative grid size-24 place-items-center">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute size-2 rounded-full"
            style={{ backgroundColor: p.c }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
            animate={{ x: p.x, y: p.y, opacity: 0, scale: [0, 1.4, 0.6] }}
            transition={{ duration: 1.1, ease: easeOut, delay: 0.35 }}
          />
        ))}
        <motion.svg viewBox="0 0 100 100" className="size-24" initial={{ scale: 0.4, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 14 }}>
          <circle cx="50" cy="50" r="48" fill="var(--color-field)" />
          <motion.path d="M30 52 L44 66 L71 37" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.3, ease: easeOut }} />
        </motion.svg>
      </div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6, ease: easeOut }}
        className="mt-10 font-display text-[clamp(1.9rem,6vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]"
      >
        {team} is registered
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="mt-5 max-w-md text-lg leading-relaxed text-slate">
        {event.registerEndpoint
          ? `We'll write to ${email} with next steps before the online briefing. See you on 30 January.`
          : "Demo mode: nothing was sent. Connect registerEndpoint in lib/event.ts to collect registrations."}
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
        <Link href="/schedule" className="rounded-full bg-ink px-7 py-4 font-semibold text-paper hover:bg-field hover:text-white">
          See the schedule
        </Link>
        <Link href="/teams" className="py-4 font-semibold underline decoration-mist decoration-2 underline-offset-[6px] hover:decoration-field">
          Meet the other teams
        </Link>
      </motion.div>
    </div>
  );
}