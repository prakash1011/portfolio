/**
 * Personal details for the site.
 * Edit this file to update the name, contact links, and writing.
 * Leave resumeUrl empty to offer a resume request by email.
 * Add a path such as "/resume.pdf" or a full URL when the file is ready.
 */

export const site = {
  name: "Prakash Pandey",
  role: "Independent full-stack developer",
  location: "India",
  email: "prakashpandey3333@gmail.com",
  github: "https://github.com/prakash1011",
  linkedin: "https://www.linkedin.com/in/prakash-pandey101/",
  resumeUrl: "/Prakash_Pandey_Resume.pdf",
  footerYear: 2026,
  intro:
    "I worked as a Software Engineer at Jamtech Technologies Pvt Ltd, and I am looking for the next opportunity.",
} as const;

export const experience = [
  {
    role: "Software Engineer",
    company: "Jamtech Technologies Pvt Ltd",
  },
] as const;

export const education = [
  {
    credential: "Master of Computer Applications",
    years: "2023–2025",
    school: "Khwaja Moinuddin Chishti Language University, Lucknow",
  },
  {
    credential: "Bachelor of Science (Computer Science)",
    years: "2018–2021",
    school: "Lucknow Christian College",
  },
  {
    credential: "Intermediate",
    years: "2017",
    school: "Lucknow Christian Inter College",
  },
  {
    credential: "Matriculation",
    years: "2015",
    school: "Florence Nightingale Inter College",
  },
] as const;

export const certifications = [
  {
    title: "Full Stack Web Development (MERN)",
    url: "https://drive.google.com/file/d/1RcI3QewICAzraZYj-ga1TXtbXI5rhqqw/view",
  },
  {
    title: "CCC",
    url: "https://drive.google.com/file/d/18tNN8mizUMsv_WBKegESk8P4H89ccn59/view",
  },
] as const;

export const expertise = [
  {
    index: "01",
    title: "Frontend",
    items: ["Angular", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    index: "02",
    title: "Backend",
    items: ["Node.js", "NestJS", "Express", "REST APIs"],
  },
  {
    index: "03",
    title: "Database & infrastructure",
    items: ["MySQL", "PostgreSQL", "TypeORM", "JWT", "Cloudflare", "Twilio"],
  },
  {
    index: "04",
    title: "Tools & workflow",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
] as const;

export const nav = [
  { href: "#work", id: "work", label: "Work", index: "02" },
  { href: "#about", id: "about", label: "About", index: "03" },
  { href: "#stack", id: "stack", label: "Stack", index: "04" },
] as const;

export function mailHref(subject?: string) {
  if (!subject) return `mailto:${site.email}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
