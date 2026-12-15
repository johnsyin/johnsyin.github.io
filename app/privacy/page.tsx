import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for John Syin's personal tools and private rclone client, including how Google user data is accessed, used, stored, and deleted.",
};

const effectiveDate = "December 15, 2026";

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-semibold tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Effective date: {effectiveDate}
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          1. Overview
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          This privacy policy covers the personal tools and applications of John
          Syin (&quot;the tools&quot;), including a privately configured{" "}
          <a
            href="https://rclone.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            rclone
          </a>{" "}
          client used to back up and sync the owner&apos;s own Google Drive.
          These tools are single-user, run locally on the owner&apos;s own
          devices, and are not offered as a public service.
        </p>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          This website (https://johnsyin.github.io) is a static site hosted on
          GitHub Pages. It does not set cookies, run analytics, or use any
          tracking or advertising technologies.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          2. Google user data we access
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          When the owner authorizes the tools through Google OAuth, the tools
          may access:
        </p>
        <ul className="list-disc space-y-2 pl-6 leading-7 text-zinc-600 dark:text-zinc-400">
          <li>
            Basic Google account information (such as the account email address)
            to identify the authorized account.
          </li>
          <li>
            Google Drive files, folders, and metadata that the owner explicitly
            authorizes the tools to read, create, update, or delete, for the
            purpose of backing up and syncing the owner&apos;s own files.
          </li>
        </ul>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          No Google user data is accessed without the owner&apos;s explicit
          authorization, and only from the owner&apos;s own devices.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          3. How Google user data is used
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          Google user data is used solely to provide the local file backup and
          sync functionality requested by the owner. Google user data is:
        </p>
        <ul className="list-disc space-y-2 pl-6 leading-7 text-zinc-600 dark:text-zinc-400">
          <li>Never sold, rented, or shared with any third party.</li>
          <li>
            Never used for advertising, marketing, profiling, or credit
            assessment.
          </li>
          <li>
            Never used to train, improve, or develop generalized artificial
            intelligence or machine learning models.
          </li>
          <li>
            Never read by any human other than the owner, except as required by
            law.
          </li>
        </ul>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          The tools&apos; use and transfer of information received from Google
          APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          4. Storage and security
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          OAuth tokens, configuration files, and synced or backed-up data are
          stored locally on the owner&apos;s own devices and, where configured,
          in the owner&apos;s own Google Drive. No Google user data, tokens, or
          credentials are transmitted to, stored on, or processed by this
          website or any server operated for these tools.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          5. Sharing and disclosure
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          Google user data is not shared with third parties, except when
          required to comply with applicable law or a valid legal request, or to
          protect the owner&apos;s rights and safety. Data transferred between
          the owner&apos;s device and Google is sent directly to Google over
          HTTPS.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          6. Data retention and deletion
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          Data is retained only for as long as the owner chooses to keep it on
          the owner&apos;s devices or in the owner&apos;s Google Drive. Access
          can be revoked at any time by:
        </p>
        <ul className="list-disc space-y-2 pl-6 leading-7 text-zinc-600 dark:text-zinc-400">
          <li>
            Visiting the{" "}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-950 underline underline-offset-4 dark:text-zinc-50"
            >
              Google Account permissions page
            </a>{" "}
            and removing access for this app, and
          </li>
          <li>
            Deleting the local rclone configuration and cached tokens from the
            owner&apos;s device.
          </li>
        </ul>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          Revoking access prevents any further access to Google user data. Data
          already downloaded to the owner&apos;s device or Google Drive is
          deleted by the owner.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          7. Changes to this policy
        </h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          This policy may be updated to reflect changes to the tools or
          applicable requirements. Updates will be posted on this page with a
          new effective date.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">8. Contact</h2>
        <p className="leading-7 text-zinc-600 dark:text-zinc-400">
          Questions about this policy or the handling of Google user data can be
          sent to John Syin through{" "}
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
