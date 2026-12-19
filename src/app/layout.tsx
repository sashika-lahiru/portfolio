import type { Metadata } from "next";
import { Anton, Archivo, Caveat_Brush } from "next/font/google";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });
const script = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });

export const metadata: Metadata = {
  title: "Saranga Lahiru | Full-Stack Developer",
  description: "Portfolio of Saranga Lahiru, a full-stack developer from Colombo, Sri Lanka.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${script.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
