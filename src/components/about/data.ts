import { Briefcase, Facebook, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

/* ───────── Hero: the "Make it less awkward" escalation ───────── */

export const heroOriginal = {
  title: ["Well...", "This is Awkward."],
  pill: "You weren't supposed to find this...but since you're here",
  button: "Make it less awkward",
};

export const awkwardSteps = [
  {
    title: ["Well...", "This is Awk-Awkward."],
    pill: "Okay, that made it worse.",
    button: "Try again",
  },
  {
    title: ["Well... well...", "This is Awk-Awk-Awkward."],
    pill: "I am now sweating.",
    button: "Please stop me",
  },
  {
    title: ["Well... well... well...", "Th-this is A-A-Awkward."],
    pill: "Nobody here is okay.",
    button: "One more time?",
  },
  {
    title: ["...", "This is Awkward."],
    pill: "I will now stand here quietly.",
    button: "Start over",
  },
];

/* ───────── Skills ───────── */

export type Skill = { icon: string; label: string; review: string };

export const skills: Skill[] = [
  { icon: "💻", label: "Self-taught Maker of WebApps", review: "I build webapps. However, not one of them is finished." },
  { icon: "⏰", label: "Never on time", review: "I say it's a skill. But, nobody thinks what I think." },
  { icon: "💸", label: "Spending Money", review: "My relationship with money is...complicated. But we're figuring it out." },
  { icon: "⏳", label: "Procrastination", review: "Because I work best under pressure..." },
  { icon: "👥", label: "Alleged People Person", review: "Maybe People Pleaser would be more appropriate." },
  { icon: "🧠", label: "Overthinking", review: "Bad habit. Not a skill. Don't confuse the two." },
  { icon: "🧾", label: "Bookkeeping and Tax Things", review: "Keeping your finances organized, so you don't have to.", },
  { icon: "❓", label: "Decision Making", review: "I would rather do literally anything else than make a decision." },
];

/* ───────── Red flags / traits ───────── */

export type Trait = { name: string; score: number; bar: string; excuse: string };

export const traits: Trait[] = [
  {
    name: "Sarcastic",
    score: 97,
    bar: "bg-neon",
    excuse: "It's a coping mechanism, and it's working great. Thanks for asking.",
  },
  {
    name: "Top-notch sense of humor",
    score: 85,
    bar: "bg-pastel-pink",
    excuse: "Dark enough to make people check on me, light enough that they laugh first.",
  },
  { name: "Patience",
    score: 43,
    bar: "bg-pastel-mint",
    excuse: "Patience is a virtue. I'm more of a vice enthusiast.",
  },
  {
    name: "Reliable as heck",
    score: 100,
    bar: "bg-pastel-lilac",
    excuse: "I will 100% be late, but I'll be there.",
  },
  {
    name: "Great taste in music",
    score: 99,
    bar: "bg-acid",
    excuse: "Eclectic is just a nice word for 'can't pick a genre and won't apologize.'",
  },
];

/* ───────── Road trip map ───────── */

export type MapState = { r: number; c: number; a: string; n: string };

export const mapStates: MapState[] = [
  { r: 0, c: 9, a: "ME", n: "Maine" },
  { r: 1, c: 8, a: "VT", n: "Vermont" },
  { r: 1, c: 9, a: "NH", n: "New Hampshire" },
  { r: 2, c: 0, a: "WA", n: "Washington" },
  { r: 2, c: 1, a: "MT", n: "Montana" },
  { r: 2, c: 2, a: "ND", n: "North Dakota" },
  { r: 2, c: 3, a: "MN", n: "Minnesota" },
  { r: 2, c: 4, a: "WI", n: "Wisconsin" },
  { r: 2, c: 5, a: "MI", n: "Michigan" },
  { r: 2, c: 8, a: "NY", n: "New York" },
  { r: 2, c: 9, a: "MA", n: "Massachusetts" },
  { r: 2, c: 10, a: "RI", n: "Rhode Island" },
  { r: 3, c: 0, a: "OR", n: "Oregon" },
  { r: 3, c: 1, a: "ID", n: "Idaho" },
  { r: 3, c: 2, a: "SD", n: "South Dakota" },
  { r: 3, c: 3, a: "IA", n: "Iowa" },
  { r: 3, c: 4, a: "IL", n: "Illinois" },
  { r: 3, c: 5, a: "IN", n: "Indiana" },
  { r: 3, c: 6, a: "OH", n: "Ohio" },
  { r: 3, c: 7, a: "PA", n: "Pennsylvania" },
  { r: 3, c: 8, a: "NJ", n: "New Jersey" },
  { r: 3, c: 9, a: "CT", n: "Connecticut" },
  { r: 4, c: 0, a: "CA", n: "California" },
  { r: 4, c: 1, a: "NV", n: "Nevada" },
  { r: 4, c: 2, a: "WY", n: "Wyoming" },
  { r: 4, c: 3, a: "NE", n: "Nebraska" },
  { r: 4, c: 4, a: "MO", n: "Missouri" },
  { r: 4, c: 5, a: "KY", n: "Kentucky" },
  { r: 4, c: 6, a: "WV", n: "West Virginia" },
  { r: 4, c: 7, a: "VA", n: "Virginia" },
  { r: 4, c: 8, a: "MD", n: "Maryland" },
  { r: 4, c: 9, a: "DE", n: "Delaware" },
  { r: 5, c: 1, a: "AZ", n: "Arizona" },
  { r: 5, c: 2, a: "UT", n: "Utah" },
  { r: 5, c: 3, a: "CO", n: "Colorado" },
  { r: 5, c: 4, a: "KS", n: "Kansas" },
  { r: 5, c: 5, a: "AR", n: "Arkansas" },
  { r: 5, c: 6, a: "TN", n: "Tennessee" },
  { r: 5, c: 7, a: "NC", n: "North Carolina" },
  { r: 5, c: 8, a: "SC", n: "South Carolina" },
  { r: 6, c: 2, a: "NM", n: "New Mexico" },
  { r: 6, c: 3, a: "OK", n: "Oklahoma" },
  { r: 6, c: 4, a: "LA", n: "Louisiana" },
  { r: 6, c: 5, a: "MS", n: "Mississippi" },
  { r: 6, c: 6, a: "AL", n: "Alabama" },
  { r: 6, c: 7, a: "GA", n: "Georgia" },
  { r: 7, c: 2, a: "TX", n: "Texas" },
  { r: 7, c: 7, a: "FL", n: "Florida" },
  { r: 8, c: 0, a: "HI", n: "Hawaii" },
  { r: 8, c: 1, a: "AK", n: "Alaska" },
  { r: 8, c: 9, a: "DC", n: "Washington D.C." },
];

export const defaultVisited = [
  "WA",
  "MT",
  "OR",
  "NV",
  "TX",
  "WI",
  "MI",
  "IN",
  "OH",
  "WV",
  "FL",
  "DC",
];

export const quips: Record<string, string> = {
  MT: "Home base. Big sky, bigger distances.",
  MI: "Where I'm from. Yes, I will point at my hand.",
  WI: "Cheese was probably involved.",
  IN: "Crossroads of America, as it keeps telling everyone.",
  OH: "Yes, it exists. Yes, I checked.",
  WV: "Country roads, as legally required to say.",
  DC: "Not a state. Counts anyway.",
  FL: "No further comment.",
  TX: "Everything is big, including the drive.",
  NV: "Allegedly.",
  WA: "Rain, coffee, repeat.",
  OR: "Visited. Survived. Gas stations remain a mystery.",
};

/* ───────── Projects (these live in the portfolio site) ───────── */

export const PORTFOLIO_URL = "https://cautioustrain.netlify.app/";

export type Project = { name: string; blurb: string; tags: string[]; tone: string; image?: string };

export const projects: Project[] = [
  {
    name: "All Synced Up",
    blurb:
      "Full-stack period tracking app with cycle predictions, household management, and data export features.",
    tags: ["React", "Node.js", "SQLite", "Full-Stack"],
    tone: "from-pastel-pink to-neon",
  },
  {
    name: "Better Budget",
    blurb:
      "React bill tracking app with Firebase Auth, partial payment support, and progress visualization.",
    tags: ["React", "Firebase", "Auth"],
    tone: "from-pastel-mint to-pastel-lilac",
  },
  {
    name: "Mood Palette",
    blurb:
      "Click a mood and the whole page re-tints to match it. Type any feeling and it gets hashed into a unique palette.",
    tags: ["HTML", "CSS", "JavaScript"],
    tone: "from-acid to-pastel-mint",
  },
  {
    name: "Guilt Trip",
    blurb:
      "A task tracker that gets harder to use the longer you ignore it. Overdue tasks trigger blur, dodging buttons, and creepy whispers.",
    tags: ["HTML", "CSS", "JavaScript"],
    tone: "from-neon to-pastel-lilac",
  },
];

/* ───────── Contact ───────── */

export const EMAIL = "akkermancaitlin@gmail.com";

export type ContactLink = { icon: LucideIcon; label: string; href: string; external: boolean };

export const contactLinks: ContactLink[] = [
  { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}`, external: false },
  {
    icon: Facebook,
    label: "facebook.com/caitlincasebolt",
    href: "https://www.facebook.com/caitlincasebolt/",
    external: true,
  },
  {
    icon: Github,
    label: "github.com/CaitlinAkkerman",
    href: "https://github.com/CaitlinAkkerman",
    external: true,
  },
  {
    icon: Linkedin,
    label: "linkedin.com/in/caitlin-akkerman",
    href: "https://www.linkedin.com/in/caitlin-akkerman/",
    external: true,
  },
  { icon: Briefcase, label: "Portfolio", href: PORTFOLIO_URL, external: true },
];
