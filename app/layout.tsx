import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agentic Job Alerts",
  description: "Personalized job alert agent that curates opportunities based on your preferences."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 font-sans">
        <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            <span className="text-lg font-semibold tracking-tight">
              Agentic Job Alerts
            </span>
            <span className="text-sm text-slate-400">
              Tailored opportunities in seconds
            </span>
          </div>
        </header>
        <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
          {children}
        </main>
        <footer className="border-t border-slate-800 bg-slate-900/80">
          <div className="mx-auto max-w-4xl px-6 py-4 text-xs text-slate-500">
            Crafted by an autonomous agent. Data shown is for demonstration only.
          </div>
        </footer>
      </body>
    </html>
  );
}
