import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Caveat_Brush } from "next/font/google";
import { profile, skills } from "@/data/portfolio";
import { shareDescription, siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });
const script = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Saranga Lahiru" },
  description: siteDescription,
  keywords: ["Saranga Lahiru", "full-stack developer", "software engineer", "Colombo", "Sri Lanka", "React", "Next.js", "Golang", "Flutter", "portfolio"],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: siteTitle,
    description: shareDescription,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: shareDescription },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { themeColor: "#0c0c0d", colorScheme: "dark" };

// Facts about me only, for search engines (nothing about other people).
const person = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#me`,
      name: profile.name,
      jobTitle: profile.role,
      url: siteUrl,
      description: siteDescription,
      address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
      worksFor: { "@type": "Organization", name: "FinTech Hive" },
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: [...new Set(skills.map((skill) => skill[0]))],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#site`, url: siteUrl, name: `${profile.name} | Portfolio`, inLanguage: "en", publisher: { "@id": `${siteUrl}/#me` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${script.variable} ${display.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
