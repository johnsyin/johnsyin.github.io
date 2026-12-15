import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://johnsyin.github.io"),
  title: {
    default: "John Syin — Personal Apps",
    template: "%s | John Syin",
  },
  description:
    "Personal, single-user tools and automations by John Syin, including a private rclone client for Google Drive.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex flex-1 flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
          <header className="border-b border-zinc-200 dark:border-zinc-800">
            <nav className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4 text-sm">
              <Link href="/" className="font-semibold tracking-tight">
                John Syin
              </Link>
              <div className="flex items-center gap-5 text-zinc-600 dark:text-zinc-400">
                <Link
                  href="/"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Home
                </Link>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Privacy Policy
                </Link>
              </div>
            </nav>
          </header>
          {children}
          <footer className="border-t border-zinc-200 dark:border-zinc-800">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-6 py-6 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between dark:text-zinc-400">
              <p>© {new Date().getFullYear()} John Syin. Personal project.</p>
              <div className="flex items-center gap-5">
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  Privacy Policy
                </Link>
                <a
                  href="https://github.com/johnsyin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  GitHub
                </a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
