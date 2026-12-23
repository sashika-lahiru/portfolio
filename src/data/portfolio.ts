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
  { screen: "meribel", title: "Baby & Me",
    facts: [["Platform", "Mobile app"], ["Built with", "Flutter · Laravel · MySQL"], ["Status", "Ministry of Health review"]], badges: [["phone", "Flutter"], ["server", "Laravel"], ["db", "MySQL"]],
    text: "Sri Lanka's paper vaccination record book as a secure mobile app, with automatic schedules and push reminders." },
  { screen: "esim", title: "HUTCH eSIM portal",
    facts: [["Platform", "Management portal"], ["Built with", "React · Golang"], ["Company", "FinTech Hive"]], badges: [["code", "React"], ["server", "Golang"], ["sim", "eSIM"]],
    text: "Features for HUTCH's eSIM management portal: responsive React screens and the Golang logic and APIs behind them." },
  { screen: "crm", title: "Cleveri CRM",
    facts: [["Platform", "Web app"], ["Built with", "React · Tailwind · Vite"], ["Company", "FinTech Hive"]], badges: [["code", "React"], ["layout", "Tailwind"], ["bolt", "Vite"]],
    text: "Real-time customer tracking, agent management and analytics, built with a cross-functional team." },
  { screen: "auditorium", title: "Auditorium Reservation",
    facts: [["Platform", "Web app"], ["Built with", "Laravel · MySQL"], ["My role", "Scrum Master & full-stack"]], badges: [["server", "Laravel"], ["db", "MySQL"], ["calendar", "Booking"]],
    text: "Replaced paper bookings for the Prof. Dayananda Somasundara Auditorium at the university's Faculty of Social Sciences. A conflict engine stops double bookings and handles approvals." },
  { screen: "sitharana", title: "Sitharana",
    facts: [["Platform", "Web app"], ["Built with", "Laravel · Bootstrap"], ["Client", "Sabaragamuwa University"]], badges: [["server", "Laravel"], ["calendar", "Booking"], ["users", "Counsellors"]],
    text: "Booking site for a university counselling centre: pick a counsellor and a free 50-minute session." },
] as const;

/** Projects you can open and use today, by screen name. The laptop shows a button to visit them. */
export const liveLinks: Record<string, string> = {
  meribel: "https://meribel.lk",
  auditorium: "http://auditorium2.sab.ac.lk",
  sitharana: "https://sitharana.sab.ac.lk",
};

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

/** The two pages of the open book after the laptop scene. Check these against your CV before sharing. */
export const education = [
  { when: "2022", title: "BSc (Hons) in Computing & Information Systems", text: "Sabaragamuwa University of Sri Lanka. Final year, results pending." },
  { when: "Jan 2025", title: "Vice Chair, IEEE Computer Society", text: "Leading a community of 200+ student members." },
  { when: "Feb 2025", title: "Intern, FinTech Hive", text: "First professional work on real banking software." },
  { when: "Aug 2025", title: "Associate Software Engineer, FinTech Hive", text: "Where I work now." },
];

export const achievements = [
  { when: "2025", title: "Best Innovative Product", text: "SLASSCOM, for BabyChart." },
  { when: "2025", title: "Best Startup, Provincial", text: "SLASSCOM Awards." },
  { when: "2024", title: "1st Runner-Up", text: "TADHack, telecom hackathon." },
  { when: "Event", title: "CodeQuest Hackathon v1.0", text: "Over 100 participants." },
];

// The two extra spreads of the book (turn the page in the Story section). Photos are in /public/gallery.
export type BookItem = { when: string; title: string; text: string };
export type BookPhoto = { src: string; w: number; h: number; alt: string; caption: string };
export type BookPage = { label: string; items: BookItem[]; photos?: BookPhoto[] };
export const bookSpreads: { left: BookPage; right: BookPage }[] = [
  {
    left: { label: "MOMENTS", items: [], photos: [
      { src: "/gallery/tadhack-2024.webp", w: 650, h: 342, alt: "The team with the 1st Runner Up board at TADHack Sri Lanka 2024", caption: "TADHack Sri Lanka 2024 · 1st Runner-Up" },
      { src: "/gallery/slasscom-2025.webp", w: 650, h: 404, alt: "The team with certificates at the SLASSCOM National Ingenuity Awards 2025", caption: "SLASSCOM National Ingenuity Awards 2025" },
    ] },
    right: { label: "LAUNCHES", items: [], photos: [
      { src: "/gallery/auditorium-launch.webp", w: 650, h: 432, alt: "Receiving a letter at Sabaragamuwa University for the Hall Reservation System", caption: "Hall Reservation System · Sabaragamuwa University" },
      { src: "/gallery/sitharana-launch.webp", w: 590, h: 341, alt: "Handing over the Sitharana Counselling System at Sabaragamuwa University", caption: "Sitharana Counselling System" },
    ] },
  },
  {
    left: { label: "TEAMS & ROLES", items: [
      { when: "Founder", title: "Co-Founder, GenO3", text: "A startup built around React, Golang and Flutter." },
      { when: "Event", title: "IT Officer, SAYTTC 2024", text: "South Asian Youth Table Tennis Championship: IT setup, connectivity, live streaming and digital scoring." },
      { when: "Agile", title: "Scrum Master, Auditorium Reservation", text: "Led the team and built the full stack." },
      { when: "Team", title: "Sitharana Counselling System", text: "Digitalising the university's counselling service, with a team of six." },
    ] },
    right: { label: "WHAT I SHIPPED", items: [
      { when: "Web", title: "Hall Reservation System", text: "For the Prof. Dayananda Somasundara Auditorium, Faculty of Social Sciences." },
      { when: "Web", title: "Sitharana", text: "Pick a counsellor and a free 50-minute session." },
      { when: "Mobile", title: "Baby & Me", text: "Sri Lanka's vaccination record book as a mobile app." },
      { when: "Portal", title: "HUTCH eSIM portal", text: "React screens and Golang APIs at FinTech Hive." },
    ] },
  },
];
