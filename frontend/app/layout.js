import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "QuickPick",
  description: "Find a few good food spots nearby without endless scrolling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-3xl font-bold tracking-tight text-neutral-950"
            >
              Quick<span className="text-emerald-600">Pick</span>
            </Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
