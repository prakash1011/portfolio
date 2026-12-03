/**
 * Selected work.
 * Add liveUrl and sourceUrl when a demo or repository is public.
 * Empty strings hide those links — they are never rendered as dead buttons.
 * Add technologies only for stacks you actually used on that project.
 */

export type ProjectLayout = "featured" | "split" | "stacked" | "panel" | "layers";

export type ProjectMotion = "open-frame" | "clip-side" | "stack" | "scale" | "layers";

export type Project = {
  id: string;
  index: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  liveUrl: string;
  sourceUrl: string;
  study: string;
  decisions: string[];
  layout: ProjectLayout;
  motion: ProjectMotion;
};

export const projects: Project[] = [
  {
    id: "review-international",
    index: "01",
    title: "Review Zimbabwe",
    summary:
      "Review Zimbabwe is a place to share experiences with local businesses. People browse categories, read written reviews, and see ratings. The live site covers Zimbabwe, from restaurants and cafés to other local services.",
    problem:
      "A review is hard to trust without a clear place, a known author, and a straightforward path from public reading to paid features.",
    solution:
      "A Next.js client on a NestJS API. TypeORM stores reviews and accounts in MySQL, JWT protects sessions, and Stripe handles subscriptions.",
    technologies: ["Next.js", "NestJS", "TypeORM", "MySQL", "JWT", "Stripe"],
    liveUrl: "https://review.co.zw/",
    sourceUrl: "",
    study: "Live site",
    decisions: [
      "Country is part of how a review is requested and shown, so place stays attached to the record.",
      "The Next.js client talks to a NestJS API. JWT is the session boundary between them.",
      "TypeORM maps reviews and accounts onto MySQL.",
      "Stripe is the path from public reading into a subscription.",
    ],
    layout: "featured",
    motion: "open-frame",
  },
  {
    id: "commanchor",
    index: "02",
    title: "COMMANCHOR",
    summary:
      "COMMANCHOR is a B2B trade-reference platform. Businesses and professionals collect verified references from people they have worked with, then share that record as a Commerce Passport through one link. Client lists stay private until the owner chooses to share them.",
    problem:
      "Proof of work is usually scattered across a CV, a profile, and one-off testimonials. Every new opportunity means assembling that record again.",
    solution:
      "COMMANCHOR keeps trade references and professional recommendations in one place. The owner shares a single link when a prospect, employer, or partner needs to see the record.",
    technologies: [],
    liveUrl: "https://commanchor.com/",
    sourceUrl: "",
    study: "Live site",
    decisions: [
      "Client lists stay private until the owner chooses to share a passport.",
      "References are requested from people who were part of the work, rather than collected as public star ratings.",
      "The passport is meant to travel with a bid, an application, or a new business relationship.",
    ],
    layout: "stacked",
    motion: "stack",
  },
];
