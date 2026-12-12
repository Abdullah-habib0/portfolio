import type { Metadata } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = Source_Serif_4({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Abdullah | AI engineer",
  description: "Portfolio of Abdullah, an AI engineer in Karachi building agents, retrieval systems, and vision-language models.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main-content" className="button skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
