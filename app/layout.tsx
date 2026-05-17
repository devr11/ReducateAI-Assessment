import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG University | New Age Tech-Driven University",
  description:
    "A premium responsive landing page for JG University, Ahmedabad, featuring programmes, campus life, alumni voices and admissions for 2026-27.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
