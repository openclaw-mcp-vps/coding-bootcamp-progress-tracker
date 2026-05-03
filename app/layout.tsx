import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coding Bootcamp Progress Tracker",
  description: "Track student progress across coding bootcamps. Dashboard for bootcamp instructors to monitor student coding progress and identify struggling learners."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9a0dbc96-f36d-49d5-8f28-64a69ff8806a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
