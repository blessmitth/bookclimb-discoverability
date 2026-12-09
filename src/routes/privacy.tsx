import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () =>
    pageHead({
      title: "Privacy Policy | BookClimb",
      description:
        "Learn what BookClimb collects through its book-review form and how Lovable visitor analytics works on the published site.",
      path: "/privacy",
    }),
});

function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="eyebrow">Privacy</p>
      <h1 className="mt-3 font-display text-4xl text-brand-ink sm:text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated December 8, 2026</p>

      <div className="mt-10 space-y-10 text-sm leading-7 text-muted-foreground">
        <section>
          <h2 className="font-display text-2xl text-brand-ink">Information you submit</h2>
          <p className="mt-3">
            When you request a book review, we collect the author’s name and email address, book
            title, Goodreads book link, genre, and any description or additional message you
            provide. The information is stored in BookClimb’s Lovable Cloud database so the
            service owner can review the request. The site does not currently send submission
            emails or email confirmations.
          </p>
          <p className="mt-3">
            Lovable provides the database and hosting infrastructure. The BookClimb service owner
            can access submissions for review. We do not display submissions publicly or share
            them with Goodreads through this site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-brand-ink">Visitor analytics</h2>
          <p className="mt-3">
            On the published site, Lovable’s visitor analytics records pages visited, where
            visitors came from, country, browser, operating system, device type, time on page,
            page speed, errors, and clicks. We record clicks and other actions for every visitor,
            unless your browser sends a Global Privacy Control signal.
          </p>
          <p className="mt-3">
            Lovable’s analytics uses no cookies, stores nothing on your device, does not keep IP
            addresses, and does not identify visitors. Lovable collects this data for us. Read
            <a className="mx-1 underline underline-offset-2" href="https://lovable.dev/privacy" rel="noreferrer" target="_blank">
              Lovable’s privacy policy
            </a>
            for how it handles the data. Detailed analytics is kept for 90 days; daily summaries
            are kept for one year.
          </p>
          <p className="mt-3">
            We count basic visit statistics for every visitor: pages visited, time on page, page
            speed and errors. This uses no cookies and doesn’t identify you.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-brand-ink">Hosting cookie</h2>
          <p className="mt-3">
            Our hosting provider sets one strictly necessary cookie. It makes sure every page you
            load comes from the same version of the site. It holds no information about you and
            expires within 7 days.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-brand-ink">External links and privacy questions</h2>
          <p className="mt-3">
            This site links to Goodreads. If you follow an external link, that service’s own
            privacy terms apply. The analytics and hosting details above describe this site.
          </p>
          <p className="mt-3">
            Tracking practices and legal requirements differ by country; check with someone who
            knows the rules where your visitors are. For a request about information you submitted,
            use the book-review form and explain what you need.
          </p>
        </section>
      </div>
    </article>
  );
}