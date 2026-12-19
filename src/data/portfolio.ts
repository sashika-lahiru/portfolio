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

// The hanging ID card on the first screen.
export const card = {
  title: "DEVELOPER CARD",
  year: "2026",
  strap: "DEVELOPER • SARANGA", // printed down the lanyard
  rows: [
    ["NAME", "Saranga Lahiru"],
    ["ROLE", "Associate Software Engineer"],
    ["STACK", "React, Golang, Flutter"],
    ["BASE", "Colombo, Sri Lanka"],
  ],
};

export const projects = [
  { theme: "noir", label: "Noir Atelier", title: "Baby & Me",
    facts: [["Platform", "Mobile app"], ["Built with", "Flutter · Laravel"], ["Status", "Ministry of Health review"]], badges: [["phone", "Flutter"], ["server", "Laravel"], ["heart", "Health"]],
    text: "A digital vaccination record app in Flutter and Laravel, under Ministry of Health review." },
  { theme: "orange", label: "Orange Persona", title: "Qpid",
    facts: [["Platform", "Web app"], ["Built with", "Next.js"], ["Launched for", "Valentine's Day"]], badges: [["code", "Next.js"], ["globe", "Web"], ["gift", "Gifting"]],
    text: "A Next.js social gifting app, launched for Valentine's Day." },
  { theme: "particle", label: "Particle Gallery", title: "HUTCH eSIM",
    facts: [["Platform", "Management portal"], ["Built with", "React · Golang"], ["Company", "FinTech Hive"]], badges: [["code", "React"], ["server", "Golang"], ["sim", "eSIM"]],
    text: "eSIM management portal in React and Golang, built at FinTech Hive." },
  { theme: "light", label: "Editorial Light", title: "SAYTTC",
    facts: [["Platform", "Website"], ["Feature", "Live match updates"], ["Visit", "sayttc.com"]], badges: [["globe", "Web"], ["live", "Live"], ["paddle", "Sport"]],
    text: "South Asian Youth Table Tennis Championships website with live match updates: sayttc.com" },
] as const;

/** name, what it is for, group, the letters on its key */
export const skills: [string, string, string, string][] = [
  ["React", "Interfaces and dashboards", "Frontend", "Re"], ["Next.js", "Fast web apps", "Frontend", "Nx"], ["Angular", "Structured front ends", "Frontend", "Ng"], ["Tailwind", "Quick, consistent styling", "Frontend", "Tw"], ["Vite", "Fast builds", "Frontend", "Vt"],
  ["JS", "Everywhere", "Frontend", "JS"], ["Flutter", "Mobile apps", "Mobile", "Fl"], ["Dart", "The language behind Flutter", "Mobile", "Dt"], ["Golang", "Backend logic and APIs", "Backend", "Go"], ["Node.js", "Server side JavaScript", "Backend", "No"],
  ["Express", "REST APIs", "Backend", "Ex"], ["Laravel", "PHP applications", "Backend", "Lv"], ["Java", "Object oriented programming", "Backend", "Jv"], ["Python", "Scripts and Flask services", "Backend", "Py"], ["PHP", "Server side web", "Backend", "PHP"],
  ["MySQL", "Relational data", "Data", "My"], ["Postgres", "Relational data", "Data", "Pg"], ["MongoDB", "Document data", "Data", "Mg"], ["Firebase", "Realtime data and hosting", "Data", "Fb"], ["Git", "Version control", "Tools", "Git"],
];

export const steps = [
  { title: "Discover", text: "Understand the problem, the users and what success looks like.", gets: "Project brief" },
  { title: "Design", text: "Sketch the screens and data before writing code.", gets: "Screen designs" },
  { title: "Build", text: "Ship in small sprints, with code reviews and Git.", gets: "Working build" },
  { title: "Test", text: "Check real flows on real devices and fix what breaks.", gets: "Test checklist" },
  { title: "Launch", text: "Deploy, watch how people use it, and improve.", gets: "Live product" },
];

export const tags = ["Web app", "Mobile app", "Dashboard", "Landing page", "REST API", "E-commerce", "UI design", "Booking system", "CRM", "Flutter", "React", "Golang"];
