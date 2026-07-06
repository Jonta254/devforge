import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "DevForge", template: "%s · DevForge" },
  description: "The developer learning platform that takes you from zero to job-ready. Courses in web dev, Python, TypeScript, React, DevOps, and more — built by developers, for developers.",
  keywords: ["learn coding", "web development course", "javascript tutorial", "react course", "python tutorial", "devops", "programming for beginners"],
  openGraph: {
    title: "DevForge — Where Developers Are Forged",
    description: "600+ lessons, 40+ projects, 8 learning paths. Go from beginner to job-ready.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
