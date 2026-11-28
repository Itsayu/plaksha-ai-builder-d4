// All event content lives here. Items marked TODO are placeholders — confirm them before launch.

export const event = {
  title: "Plaksha AI Builders Challenge",
  shortTitle: "AI Builders Challenge",
  host: "Plaksha University",
  venue: "Plaksha University, Mohali, Punjab",
  startsAt: "2027-01-30T09:00:00+05:30", // 30 January 2027, 09:00 IST
  dateLabel: "Saturday, 30 January 2027",
  registrationCloses: "23 January 2027", // TODO
  contactEmail: "aibuilders@plaksha.edu.in", // TODO
  // TODO: set to a URL that accepts a JSON POST (Formspree, a Google Apps Script, your own API route…).
  // While empty, the register form runs in demo mode and says so on screen.
  registerEndpoint: "",
  tagline:
    "A one-day build challenge at Plaksha University for people who want to make AI do something worth using. Pick a theme, form a team, and demo a working prototype by evening.",
  manifesto:
    "Getting a model to answer is no longer the hard part. Knowing what to build with it is. For one day in January, Plaksha opens its labs to students who want to find out, and leave with something that works.",
};

// The company that organises and runs the event on Plaksha's behalf. Shown in the hero, loader,
// footer, FAQ, sponsor and partner pages, and page metadata.
export const organiser = {
  name: "D4 Experiences",
  role: "Event management",
  line: "Organised and managed by D4 Experiences",
  url: "", // TODO: D4 Experiences website, e.g. "https://…"
  email: "", // TODO: D4 Experiences contact for partnerships and logistics
  logo: "", // TODO: optional, e.g. "/logos/d4-experiences.svg" (put the file in /public/logos)
};

// Shown in the top bar on desktop
export const nav = [
  { href: "/themes", label: "Themes" },
  { href: "/schedule", label: "Schedule" },
  { href: "/mentors", label: "Mentors & judges" },
  { href: "/teams", label: "Teams" },
  { href: "/sponsors", label: "Sponsors" },
];

// Shown under "More" on desktop
export const navMore = [
  { href: "/prizes", label: "Prizes", note: "Awards for each theme" },
  { href: "/community", label: "Community partners", note: "Clubs and communities backing the event" },
  { href: "/faq", label: "FAQ", note: "Teams, rules, judging, travel" },
  { href: "/code-of-conduct", label: "Code of conduct", note: "How we look after each other" },
];

export const allPages = [{ href: "/", label: "Home" }, ...nav, ...navMore, { href: "/register", label: "Register" }];

export type Tone = "field" | "sarson" | "ink";

export type Theme = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  body: string;
  ideas: string[];
  lookingFor: { title: string; detail: string }[];
  tone: Tone;
};

export const themes: Theme[] = [
  {
    slug: "reimagining-work",
    title: "Reimagining how people work with AI",
    short: "Reimagine work",
    summary:
      "Most AI still lives in a chat box. Build the tool that changes the shape of someone's workday.",
    body:
      "Agents that finish tasks instead of suggesting them. Interfaces that go beyond the prompt. Collaboration where AI is a teammate with a clear role, not a search bar with opinions. We're looking for projects where a real person's day gets measurably different.",
    ideas: [
      "A lab notebook that writes up the analysis while you run the experiment",
      "Meetings that end with the tasks already assigned and tracked",
      "An assistant that learns a team's workflow by watching, then offers to take a step over",
      "A design tool where you sketch on paper and the interface builds itself",
    ],
    lookingFor: [
      { title: "A real workflow", detail: "Name the person and the task. Show the before and after." },
      { title: "Fewer steps, not more", detail: "The best entries remove work instead of adding a new tool to manage." },
      { title: "Sensible handoffs", detail: "Be clear about when the AI acts on its own and when it checks with a person." },
    ],
    tone: "field",
  },
  {
    slug: "real-world-impact",
    title: "AI that creates meaningful real-world impact",
    short: "Real-world impact",
    summary:
      "Pick a real problem with real people behind it, farms, clinics, classrooms, city services.",
    body:
      "Build something people could use next week, not next decade. Constraints are part of the brief: low bandwidth, regional languages, shared phones, users who have never typed a prompt. Projects that respect those constraints will stand out.",
    ideas: [
      "Crop disease diagnosis from a photo, answered on WhatsApp in Punjabi",
      "A triage helper for primary health centres with patchy connectivity",
      "Plain-language explainers for government schemes, matched to who's eligible",
      "Voice-first tutoring for students who learn better by talking than typing",
    ],
    lookingFor: [
      { title: "Someone who needs it", detail: "Tell us who the user is. Bonus points if you've spoken to one." },
      { title: "Works in the real conditions", detail: "Offline, low-end phones, local languages, design for them." },
      { title: "Honest about limits", detail: "Show what happens when the model is wrong, and how users stay safe." },
    ],
    tone: "sarson",
  },
  {
    slug: "push-the-boundaries",
    title: "Push the boundaries of what AI can do",
    short: "Push the boundaries",
    summary:
      "For builders who want to find the edge: new capabilities, unusual modalities, tiny hardware.",
    body:
      "Squeeze a model onto a microcontroller. Get agents to coordinate across a fleet of sensors. Build the evaluation that exposes what today's systems still get wrong. This theme rewards technical ambition, a partial result on a hard problem beats a polished result on an easy one.",
    ideas: [
      "A vision model running on a microcontroller, no cloud required",
      "Agents that coordinate across a group of robots or drones",
      "A benchmark that catches a failure mode nobody has measured yet",
      "New ways to interact with models: gesture, sound, haptics",
    ],
    lookingFor: [
      { title: "A hard problem", detail: "Tell us why it hasn't been done, and what you tried." },
      { title: "Evidence", detail: "Numbers, ablations, a live demo, show it works, not that it could." },
      { title: "Clear write-up", detail: "Another team should be able to build on what you learned." },
    ],
    tone: "ink",
  },
];

export const getTheme = (slug: string) => themes.find((t) => t.slug === slug);

export const stats = [
  { value: 1, label: "day on campus" },
  { value: 3, label: "themes to choose from" },
  { value: 8, label: "hours of building" },
  { value: 4, label: "people per team, at most" },
];

// TODO: final timings to be announced
export const schedule = [
  { time: "08:30", title: "Check-in", detail: "Collect your badge, find your team table, get on the Wi-Fi." },
  { time: "09:30", title: "Opening and theme brief", detail: "What the judges are looking for, and a walkthrough of the tools and credits available." },
  { time: "10:00", title: "Building starts", detail: "Mentors from Plaksha faculty and industry rotate through the floor all day." },
  { time: "13:00", title: "Lunch and mentor check-ins", detail: "A short checkpoint so every team has a demo plan by afternoon." },
  { time: "17:30", title: "Submissions close", detail: "Repository link, a two-minute video, and a one-paragraph description." },
  { time: "18:00", title: "Demos and judging", detail: "Shortlisted teams present live. Three minutes each, working prototype only." },
  { time: "19:30", title: "Results and dinner", detail: "Winners announced for each theme." },
];

// TODO: confirm dates
export const beforeTheDay = [
  { date: "Now", title: "Registration opens", detail: "Register as a team, or alone and we'll help you find teammates." },
  { date: "23 Jan", title: "Registration closes", detail: "You can edit your team until midnight IST." },
  { date: "26 Jan", title: "Online briefing", detail: "A one-hour call covering rules, tools, credits and judging." },
  { date: "30 Jan", title: "Build day", detail: "Doors open at 08:30 at Plaksha University." },
];

export const details = [
  { label: "Organised by", value: "D4 Experiences, on behalf of Plaksha University" },
  { label: "Who can join", value: "University students and recent graduates, from any discipline" }, // TODO
  { label: "Team size", value: "1 to 4 people. Solo builders welcome" },
  { label: "Cost", value: "Free. Meals, power, Wi-Fi and API credits are covered" },
  { label: "Bring", value: "A laptop, a charger, and an idea you're willing to throw away" },
];

export type FaqCategory = "General" | "Teams" | "Building" | "Judging";

export const faqs: { q: string; a: string; category: FaqCategory }[] = [
  { category: "General", q: "Who is running the challenge?", a: "Plaksha University hosts the challenge on its campus. D4 Experiences, an event management company, organises and manages it, from registration to the day itself." },
  { category: "General", q: "Who can take part?", a: "University students and recent graduates from any discipline. You don't need to be a Plaksha student." },
  { category: "General", q: "Does it cost anything?", a: "No. Entry is free, and meals, Wi-Fi, power and API credits are provided on the day." },
  { category: "General", q: "Is accommodation provided?", a: "It's a one-day event, so accommodation isn't included. Write to us if you're travelling from far and we'll share nearby options." },
  { category: "Teams", q: "How big can a team be?", a: "One to four people. Teams that mix engineering, design and domain knowledge tend to do best." },
  { category: "Teams", q: "I don't have a team. Can I still join?", a: "Yes. Register solo and tick 'Help me find a team'. We'll run a short team-matching session at the online briefing." },
  { category: "Building", q: "Do I need to be an AI expert?", a: "No. Plenty of strong projects come from people who are great at product, design or a specific domain like agriculture or health." },
  { category: "Building", q: "Can I start building before the day?", a: "You can research, sketch and choose your stack beforehand. All submitted code must be written on the day; we check commit history for shortlisted teams." },
  { category: "Building", q: "Which models and APIs can we use?", a: "Any. Open-source models, hosted APIs, your own fine-tunes, all fine. Sponsor credits are shared at check-in." },
  { category: "Judging", q: "How is judging done?", a: "Each theme is judged separately on usefulness, technical depth, and how well the demo works live. Slides without a working prototype don't score." },
  { category: "Judging", q: "What do winners get?", a: "Prizes for each theme will be announced before registration closes." }, // TODO
];

// ---------- Mentors & judges ----------
// Leave `name` empty to show a "to be announced" card for that slot.
// Add a photo by putting it in /public/people and setting `photo: "/people/file.jpg"`.
export type Person = { name: string; role: string; org: string; expertise: string; photo?: string; link?: string };

export const mentors: Person[] = [
  { name: "", role: "", org: "", expertise: "Agents and LLM tooling" },
  { name: "", role: "", org: "", expertise: "Health and clinical AI" },
  { name: "", role: "", org: "", expertise: "Agriculture and climate" },
  { name: "", role: "", org: "", expertise: "Edge and embedded ML" },
  { name: "", role: "", org: "", expertise: "Design and human–AI interaction" },
  { name: "", role: "", org: "", expertise: "Responsible AI and safety" },
  { name: "", role: "", org: "", expertise: "Product and go-to-market" },
  { name: "", role: "", org: "", expertise: "Robotics and multi-agent systems" },
];

export const judges: Person[] = [
  { name: "", role: "", org: "", expertise: "Reimagining how people work with AI" },
  { name: "", role: "", org: "", expertise: "AI that creates meaningful real-world impact" },
  { name: "", role: "", org: "", expertise: "Push the boundaries of what AI can do" },
  { name: "", role: "", org: "", expertise: "Industry" },
  { name: "", role: "", org: "", expertise: "Plaksha faculty" },
];

export const judgingCriteria = [
  { title: "Usefulness", weight: 30, detail: "Does it solve a real problem for a real person?" },
  { title: "Technical depth", weight: 30, detail: "How hard was it, and how well is it built?" },
  { title: "Live demo", weight: 25, detail: "Does it actually work in front of the judges?" },
  { title: "Responsible design", weight: 15, detail: "Have you thought about failure, misuse and privacy?" },
]; // TODO: confirm weights

// ---------- Sponsors & community partners ----------
// Add a logo by putting an SVG/PNG in /public/logos and setting `logo`. Empty slots show "Your logo here".
export type Org = { name: string; url?: string; logo?: string };

export const sponsorTiers: { tier: string; blurb: string; size: "xl" | "lg" | "md"; slots: Org[] }[] = [
  { tier: "Title sponsor", blurb: "Name on the event, keynote slot, judging seat", size: "xl", slots: [{ name: "" }] },
  { tier: "Gold", blurb: "Track sponsorship, booth, hiring access", size: "lg", slots: [{ name: "" }, { name: "" }] },
  { tier: "Silver", blurb: "Logo on site and stage, swag in the kit", size: "md", slots: [{ name: "" }, { name: "" }, { name: "" }] },
  { tier: "Tools and credits", blurb: "API credits, compute or hardware for teams", size: "md", slots: [{ name: "" }, { name: "" }, { name: "" }, { name: "" }] },
];

export const sponsorReasons = [
  { title: "Meet builders early", detail: "Spend a day with students who ship, and see how they work under pressure." },
  { title: "Real feedback on your tools", detail: "Teams build on your APIs and hardware and tell you what's missing." },
  { title: "Back work that matters", detail: "Fund prizes for projects in health, agriculture and public services." },
];

export const communityPartners: Org[] = [{ name: "" }, { name: "" }, { name: "" }, { name: "" }, { name: "" }, { name: "" }];

export const partnerAsks = [
  { title: "Spread the word", detail: "Share the challenge with your members and channels." },
  { title: "Nominate mentors", detail: "Point us to people in your community who should be in the room." },
  { title: "Bring a team", detail: "Encourage your members to register together." },
];

export const partnerGets = [
  { title: "Logo on the site and stage", detail: "Listed on this page and in the opening session." },
  { title: "Reserved places", detail: "Priority review for teams you nominate." },
  { title: "A seat at the demos", detail: "Two passes for your organisers to watch the finals." },
];

export const sponsorEmail = "partners@plaksha.edu.in"; // TODO
export const sponsorDeckUrl = ""; // TODO: link to a PDF deck

// ---------- Teams ----------
// SAMPLE data so the page has something to show. Replace with real registrations
// (or load from your form's backend) and set `sample: false`.
export const teamsAreSample = true;

export type Team = { name: string; theme: string; college: string; members: string[]; lookingFor?: string[]; idea: string };

export const teams: Team[] = [
  { name: "Sarson Labs", theme: "real-world-impact", college: "Sample college", members: ["Aanya", "Rohit", "Mehak"], lookingFor: ["Designer"], idea: "Leaf-photo crop diagnosis over WhatsApp, in Punjabi." },
  { name: "Standup Zero", theme: "reimagining-work", college: "Sample college", members: ["Kabir", "Isha"], lookingFor: ["Backend developer", "PM"], idea: "Meetings that end with tasks filed and owners tagged." },
  { name: "Tiny Eyes", theme: "push-the-boundaries", college: "Sample college", members: ["Arjun", "Simran", "Dev", "Nikhil"], idea: "A vision model on a microcontroller for wildlife counts." },
  { name: "Clinic Compass", theme: "real-world-impact", college: "Sample college", members: ["Naina", "Harsh"], lookingFor: ["ML engineer"], idea: "Offline-first triage helper for primary health centres." },
  { name: "Notebook Ghost", theme: "reimagining-work", college: "Sample college", members: ["Tara"], lookingFor: ["Frontend developer", "Researcher"], idea: "A lab notebook that writes up your analysis as you go." },
  { name: "Red Team Raga", theme: "push-the-boundaries", college: "Sample college", members: ["Vikram", "Zoya", "Pranav"], idea: "A benchmark for code-switching failures in Indian languages." },
  { name: "Scheme Saathi", theme: "real-world-impact", college: "Sample college", members: ["Gurleen", "Aman", "Riya"], idea: "Plain-language guide to government schemes you qualify for." },
  { name: "Handoff", theme: "reimagining-work", college: "Sample college", members: ["Sahil", "Meera", "Jai"], lookingFor: ["Designer"], idea: "An agent that learns your team's workflow by watching." },
];

// ---------- Prizes ----------
export const prizes = [
  { title: "Theme winner", amount: "To be announced", note: "One for each of the three themes", featured: true },
  { title: "Runner-up", amount: "To be announced", note: "One for each theme", featured: false },
  { title: "Best first-time builders", amount: "To be announced", note: "For teams where everyone is new to hackathons", featured: false },
  { title: "Best use of open models", amount: "To be announced", note: "Built mostly on open-weight models", featured: false },
  { title: "People's choice", amount: "To be announced", note: "Voted by everyone in the room", featured: false },
]; // TODO: amounts and perks

// ---------- Code of conduct ----------
export const conduct: { id: string; title: string; body: string[] }[] = [
  {
    id: "pledge",
    title: "Our pledge",
    body: [
      "The AI Builders Challenge is for everyone who wants to build, whatever their background, discipline, experience, gender, caste, religion, language, disability or appearance.",
      "Everyone taking part, builders, mentors, judges, volunteers, sponsors and staff, agrees to this code from the moment they register until the event ends, online and on campus.",
    ],
  },
  {
    id: "expected",
    title: "What we expect",
    body: [
      "Be generous with help and patient with questions. Many people here are building with AI for the first time.",
      "Give feedback on work, not people. Critique ideas directly and kindly.",
      "Respect the venue, the equipment and the people who keep the day running.",
      "Follow instructions from organisers and campus staff, especially on safety.",
    ],
  },
  {
    id: "unacceptable",
    title: "What isn't acceptable",
    body: [
      "Harassment of any kind, including offensive comments, intimidation, stalking, unwanted photography or recording, and unwelcome physical contact or attention.",
      "Discriminatory jokes, slurs or imagery, in person, on screen or in your project.",
      "Disrupting talks, demos or other teams' work.",
      "Encouraging any of the above, or retaliating against someone who reports it.",
    ],
  },
  {
    id: "responsible-ai",
    title: "Building responsibly",
    body: [
      "Don't build tools whose main purpose is to deceive, surveil, harass or harm people, including deepfakes of real people without their consent.",
      "Only use data you have the right to use. Don't upload other people's personal information to third-party models without consent.",
      "Say clearly in your submission which parts were generated by AI and which models or datasets you used.",
      "Respect the terms of service and licences of the tools, models and code you build on.",
    ],
  },
  {
    id: "fair-play",
    title: "Fair play",
    body: [
      "All submitted code must be written on the day. Planning, sketching and research beforehand are fine.",
      "Credit any open-source code, libraries or assets you use.",
      "Don't misrepresent what your demo can do. Judges value an honest partial result over a staged one.",
    ],
  },
  {
    id: "reporting",
    title: "Reporting a problem",
    body: [
      "If something makes you or someone else feel unsafe or unwelcome, talk to any D4 Experiences organiser wearing a staff badge, or write to the address below. You can report anonymously.",
      "We'll listen, keep your report as confidential as we can, and act quickly. You won't face any consequences for reporting in good faith.",
    ],
  },
  {
    id: "consequences",
    title: "What happens next",
    body: [
      "Organisers may take any action they think is appropriate, from a warning to removing someone from the event, disqualifying their team, and informing their institution where needed.",
      "These rules apply to everyone equally, including sponsors and mentors.",
    ],
  },
];

export const conductEmail = "conduct@plaksha.edu.in"; // TODO

// ---------- Closing call-to-action bands ----------
// The blue band at the bottom of a page (widens into place, drifting words, magnetic button, flush on the
// footer). Every page's band text lives here. Pages that use the band without choosing one get `register`.
//   title    heading
//   body     one short line under it
//   href     where the main button goes (a page, or a mailto: link)
//   button   main button label
//   note     optional small line under the text, e.g. an email address
//   bigText  the oversized words drifting behind the band
//   secondary optional outlined second button

export type Cta = {
  title: string;
  body: string;
  href: string;
  button: string;
  bigText: string;
  note?: string;
  secondary?: { href: string; label: string };
};

const mailto = (email: string, subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

export const ctas = {
  // Home, themes, schedule and prizes pages
  register: {
    title: "Register your team",
    body: `Registration closes on ${event.registrationCloses}. It takes about three minutes, and you can register solo if you're still looking for teammates.`,
    href: "/register",
    button: "Start registration",
    bigText: "30 January 2027",
  },
  // Teams page
  teams: {
    title: "Add your team",
    body: "Register in four short steps. No team yet? Sign up solo and we'll help you find teammates.",
    href: "/register",
    button: "Start registration",
    bigText: "Join the build",
  },
  // Sponsors page (also used by the empty "Your logo here" slots)
  sponsors: {
    title: "Sponsor the challenge",
    body: `Tell us your goals and ${organiser.name} will send the deck with tiers and pricing.`,
    href: mailto(sponsorEmail, "Sponsoring the AI Builders Challenge"),
    button: "Become a sponsor",
    note: sponsorEmail,
    bigText: "Partner with us",
    secondary: sponsorDeckUrl ? { href: sponsorDeckUrl, label: "Download the deck" } : undefined,
  },
  // Community partners page (also used by the empty "Your logo here" slots)
  community: {
    title: "Run a club or community?",
    body: `Partnering is free. Tell us about your group and ${organiser.name} will get back to you.`,
    href: mailto(sponsorEmail, "Community partnership for the AI Builders Challenge"),
    button: "Become a partner",
    note: sponsorEmail,
    bigText: "Build together",
  },
  // Mentors & judges page
  mentors: {
    title: "Want to mentor or judge?",
    body: `If you build with AI, give a few hours on the day. ${organiser.name} will get back to you with details.`,
    href: mailto(event.contactEmail, "Mentoring at the AI Builders Challenge"),
    button: "Get in touch",
    note: event.contactEmail,
    bigText: "Share what you know",
  },
} satisfies Record<string, Cta>;