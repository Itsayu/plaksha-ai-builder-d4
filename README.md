# Plaksha AI Builders Challenge — website

Next.js 16 (App Router, Turbopack) · React 19.2 · TypeScript · Tailwind CSS v4 · Motion (`motion/react`, formerly Framer Motion)

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero (fits one screen), countdown, theme strip, manifesto, theme cards, key details, ways to get involved, register band |
| `/themes`, `/themes/[slug]` | The three themes, and a full brief for each |
| `/schedule` | Before the day, and the day's timeline |
| `/mentors` | Mentors and judges, plus the judging criteria |
| `/teams` | Registered teams and people looking for teammates |
| `/sponsors` | Sponsor tiers, why sponsor, contact |
| `/community` | Community partners and how to become one |
| `/prizes` | Prizes for each theme |
| `/faq` | Searchable questions by category |
| `/code-of-conduct` | Standards, rules and how to report a problem |
| `/register` | Four-step registration form (`?theme=<slug>` preselects a theme) |

## Light and dark themes

The switch is in the top-right corner. The new theme spreads in a circle from the button across the whole
screen (View Transitions API; browsers without it switch instantly). The choice is saved, and first-time
visitors get their device's setting. Colours are CSS variables in `app/globals.css`; blue is used only for
the register band.

## Animation

Page-change curtain naming the destination, scroll-progress bar, trailing cursor ring (desktop only),
hide-on-scroll header with a sliding active pill, word-by-word headings, flip-down countdown, a theme strip
that reacts to scroll speed, scroll-lit manifesto, tilting theme cards, stacking theme cards, scroll-linked
timeline, magnetic buttons and a multi-step form. Everything respects the device's reduced-motion setting.

## Edit the content

All content is in `lib/event.ts`. Lines marked `TODO` are placeholders — mentors, judges, sponsors, partners,
sample teams, prizes, dates and emails. Empty slots show as "Announcing soon".

To collect registrations, set `registerEndpoint` to a URL that accepts a JSON `POST` (Formspree, a Google Apps
Script, or your own API route). Until then the form runs in demo mode and says so.

## Deploy

Push to GitHub and import into Vercel — no configuration needed.

## Organiser

The event is organised and managed by **D4 Experiences** on behalf of Plaksha University. Their name appears in
the hero, intro loader, footer, mobile menu, "Before you register" details, FAQ, sponsor, partner, mentor and
code-of-conduct pages, and the page metadata. Set their website, email and logo in `organiser` in `lib/event.ts`.

## Loaders

- **Intro loader:** counts to 100 while fonts load, then lifts away. Shown once per browser session and skipped
  for reduced motion. The hero animation waits for it.
- **Page progress bar:** a mustard bar along the top while moving between pages.
- **`app/loading.tsx`:** skeleton shown if a page takes time to load.
- **Images:** mentor photos and logos shimmer until they've loaded, then fade in.

## Small screens

Layouts are built to work down to 300px wide. Check them in your browser's device toolbar at 300px.

## Page width

Every section, the menu bar, the footer and the full-screen layers share one container, so content lines up on
the same edges on every page. It's defined once in `app/globals.css`:

- `--site-max` (80rem): the widest the content gets
- `--gutter`: side padding, 1.25rem on phones and 2rem from 640px up
- `page-wrap`: the container itself; use it for any new section
- `page-inset` / `page-inset-left`: for edge-to-edge layers or strips whose content should start on the same edge

Change `--site-max` or `--gutter` to resize the whole site at once.
