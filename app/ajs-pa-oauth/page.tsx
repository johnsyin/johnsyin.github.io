import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AJS PA OAuth",
  description:
    "Personal OAuth client used with rclone by its owner to back up and sync the owner's own Google Drive.",
};

export default function OAuthAppHome() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Personal OAuth client
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          AJS PA OAuth
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A privately configured Google OAuth client used by its owner with{" "}
          <a
            href="https://rclone.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            rclone
          </a>{" "}
          to back up and sync the owner&apos;s own Google Drive from the
          owner&apos;s own devices.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Single-user tool
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          This is not a public or commercial service. It is authorized and used
          only by its owner, for the owner&apos;s own Google account and files.
          No accounts or sign-ups are offered, and no data is sent to or stored
          on this website.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Policies
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/ajs-pa-oauth/privacy/"
            className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
          >
            <h3 className="font-semibold">Privacy Policy</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              How Google user data is accessed, used, stored, and deleted.
            </p>
          </Link>
          <Link
            href="/ajs-pa-oauth/terms/"
            className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
          >
            <h3 className="font-semibold">Terms of Service</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Terms that apply to use of this personal OAuth client.
            </p>
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          Questions can be sent to John Syin through{" "}
          <a
            href="https://github.com/johnsyin"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            github.com/johnsyin
          </a>
          .
        </p>
      </section>
    </main>
  );
}
