// The address of the live site. On Vercel it is filled in by itself; set NEXT_PUBLIC_SITE_URL if you use your own domain.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const siteTitle = "Saranga Lahiru | Full-Stack Developer in Colombo, Sri Lanka";
// shorter text for link previews (WhatsApp, LinkedIn, X show about 125 characters)
export const shareDescription = "Full-stack developer in Colombo, Sri Lanka, building web and mobile apps with React, Golang and Flutter.";
export const siteDescription =
  "Full-stack developer in Colombo, Sri Lanka. Associate Software Engineer at FinTech Hive, building web and mobile apps with React, Golang and Flutter.";
