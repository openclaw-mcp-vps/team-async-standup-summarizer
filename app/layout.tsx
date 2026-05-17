import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StandupAI – Turn async team updates into digestible summaries",
  description: "Collects async standup messages from Slack/Discord, creates AI-powered summaries highlighting blockers and achievements for remote team leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="47ceb0bd-10af-4541-a679-6d96dd63ca54"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
