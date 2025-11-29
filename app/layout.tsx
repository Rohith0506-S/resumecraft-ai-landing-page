import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ResumeCraft AI — Create job-winning resumes",
  description:
    "AI-powered resume builder with ATS score, templates and smart suggestions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#050816] text-white">
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}
