import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-12 px-6 py-16">
      <section className="flex flex-col gap-4">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Personal apps &amp; automations
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          John Syin&apos;s personal tools
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          This site hosts information about personal, single-user software and
          command-line tools built and used by John Syin. Nothing here is a
          public commercial service, and no accounts or sign-ups are offered.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          What runs here
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="font-semibold">Private rclone client</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              A privately configured Google OAuth client used with{" "}
              <a
                href="https://rclone.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
              >
                rclone
              </a>{" "}
              to back up and sync the owner&apos;s own Google Drive files from a
              personal computer. It is authorized and used only by its owner.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="font-semibold">Personal scripts &amp; experiments</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Small utilities and automations for personal productivity. Any
              Google API access is initiated by the owner, on the owner&apos;s
              own devices, for the owner&apos;s own data.
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Data &amp; privacy
        </h2>
        <p className="max-w-2xl leading-7 text-zinc-600 dark:text-zinc-400">
          These tools run locally on the owner&apos;s devices. OAuth tokens and
          Google Drive data stay on the owner&apos;s computer and are never sent
          to or stored on this website, which is a static GitHub Pages site with
          no cookies, analytics, or tracking.
        </p>
        <div>
          <Link
            href="/privacy"
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Read the privacy policy
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
