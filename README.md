# Plaksha AI Builders Challenge

Website for the Plaksha AI Builders Challenge, 30 January 2027. Organised by D4 Experiences.

Built with Next.js 16, TypeScript, Tailwind CSS and Motion.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit the content

All text lives in `lib/event.ts`: dates, themes, schedule, FAQs, mentors, sponsors, prizes and emails.
Lines marked `TODO` are placeholders to replace before launch.

To collect registrations, set `registerEndpoint` in `lib/event.ts` to a URL that accepts a JSON `POST`
(for example Formspree or a Google Apps Script). Until then the form runs in demo mode.

## Colours and width

Colours and the page width are set in `app/globals.css`.

## Deploy

Push to GitHub and import the repository into Vercel.