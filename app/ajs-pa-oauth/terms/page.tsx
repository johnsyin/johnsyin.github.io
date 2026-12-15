import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AJS PA OAuth — Terms of Service",
  description:
    "Terms of service for AJS PA OAuth, a personal single-user OAuth client used with rclone.",
};

const effectiveDate = "December 15, 2026";

export default function TermsOfService() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-semibold tracking-tight">
          Terms of Service
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          AJS PA OAuth · Effective date: {effectiveDate}
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          1. Acceptance of these terms
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          These terms govern use of the AJS PA OAuth application (&quot;the
          app&quot;), a privately configured Google OAuth client used with{" "}
          <a
            href="https://rclone.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            rclone
          </a>
          . By authorizing or using the app, you agree to these terms. If you do
          not agree, do not authorize or use the app.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          2. Description of the app
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          The app is a personal, single-user tool that lets its owner back up and
          sync the owner&apos;s own Google Drive files from the owner&apos;s own
          devices. It is not a public or commercial service, and no accounts,
          subscriptions, or support commitments are offered.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          3. Acceptable use
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          You agree to use the app only with Google accounts and data that you
          are authorized to access, and only in compliance with applicable law
          and Google&apos;s terms and policies. You must not attempt to use the
          app to access another person&apos;s data without permission, or to
          interfere with Google&apos;s services.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          4. Third-party services
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          The app interacts with Google APIs and is used alongside rclone. Use of
          Google services is subject to Google&apos;s own terms and policies, and
          use of rclone is subject to its own license and terms. These terms do
          not modify any agreement you have with those third parties. See the{" "}
          <Link
            href="/ajs-pa-oauth/privacy/"
            className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            Privacy Policy
          </Link>{" "}
          for how Google user data is handled.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          5. No warranty
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          The app is provided &quot;as is&quot; and &quot;as available&quot;,
          without warranties of any kind, whether express or implied, including
          warranties of merchantability, fitness for a particular purpose, and
          non-infringement. Backup and sync may fail, be delayed, or lose data;
          you are responsible for maintaining independent backups.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          6. Limitation of liability
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          To the maximum extent permitted by law, the owner of the app shall not
          be liable for any indirect, incidental, special, consequential, or
          punitive damages, or for any loss of data, files, or profits, arising
          from or related to use of the app.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          7. Termination
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          You may stop using the app at any time and revoke its access through
          the{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            Google Account permissions page
          </a>
          . The owner may modify, suspend, or discontinue the app at any time
          without notice.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          8. Changes to these terms
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          These terms may be updated from time to time. Updates will be posted on
          this page with a new effective date. Continued use of the app after
          changes are posted constitutes acceptance of the updated terms.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">9. Contact</h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          Questions about these terms can be sent to John Syin through{" "}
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

      <footer className="border-t border-zinc-200 pt-6 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <Link
          href="/ajs-pa-oauth/"
          className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
        >
          ← AJS PA OAuth
        </Link>
      </footer>
    </main>
  );
}
