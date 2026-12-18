// All the words on the site live here. Edit this file to change them.
export const profile = {
  name: "Saranga Lahiru",
  firstName: "SARANGA",
  tagline: "full-stack dev",
  role: "Associate Software Engineer",
  location: "Colombo, Sri Lanka",
  email: "sashikalahiru01@gmail.com",
  github: "https://github.com/SarangaLahiru",
  linkedin: "https://linkedin.com/in/saranga-lahiru-98049824a",
  about:
    "Associate Software Engineer at FinTech Hive and a startup co-founder from Colombo. I build web and mobile products with React, Golang and Flutter.",
};

export const projects = [
  { theme: "noir", label: "Noir Atelier", title: "Baby & Me", text: "A digital vaccination record app in Flutter and Laravel, under Ministry of Health review." },
  { theme: "orange", label: "Orange Persona", title: "Qpid", text: "A Next.js social gifting app, launched for Valentine's Day." },
  { theme: "particle", label: "Particle Gallery", title: "HUTCH eSIM", text: "eSIM management portal in React and Golang, built at FinTech Hive." },
  { theme: "light", label: "Editorial Light", title: "SAYTTC", text: "South Asian Youth Table Tennis Championships website with live match updates: sayttc.com" },
] as const;

export const skills: [string, string][] = [
  ["React", "Interfaces and dashboards"], ["Next.js", "Fast web apps"], ["Angular", "Structured front ends"], ["Tailwind", "Quick, consistent styling"], ["Vite", "Fast builds"],
  ["Flutter", "Mobile apps"], ["Golang", "Backend logic and APIs"], ["Node.js", "Server side JavaScript"], ["Express", "REST APIs"], ["Laravel", "PHP applications"],
  ["Java", "Object oriented programming"], ["Python", "Scripts and Flask services"], ["Dart", "The language behind Flutter"], ["PHP", "Server side web"], ["JS", "Everywhere"],
  ["MySQL", "Relational data"], ["Postgres", "Relational data"], ["MongoDB", "Document data"], ["Firebase", "Realtime data and hosting"], ["Git", "Version control"],
];

export const steps = [
  { title: "Discover", text: "Understand the problem, the users and what success looks like." },
  { title: "Design", text: "Sketch the screens and data before writing code." },
  { title: "Build", text: "Ship in small sprints, with code reviews and Git." },
  { title: "Test", text: "Check real flows on real devices and fix what breaks." },
  { title: "Launch", text: "Deploy, watch how people use it, and improve." },
];

export const tags = ["Web app", "Mobile app", "Dashboard", "Landing page", "REST API", "E-commerce", "UI design", "Booking system", "CRM", "Flutter", "React", "Golang"];
