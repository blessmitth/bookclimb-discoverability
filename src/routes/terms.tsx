import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () =>
    pageHead({
      title: "Terms of Service | BookClimb",
      description:
        "Read the terms for using BookClimb’s independent Goodreads Listopia research and book discoverability service.",
      path: "/terms",
    }),
});

function TermsPage() {
  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="eyebrow">Terms</p>
      <h1 className="mt-3 font-display text-4xl text-brand-ink sm:text-5xl">Terms of Service</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated December 8, 2026</p>

      <div className="mt-10 space-y-10 text-sm leading-7 text-muted-foreground">
        <section>
          <h2 className="font-display text-2xl text-brand-ink">The service</h2>
          <p className="mt-3">
            BookClimb helps authors explore relevant Goodreads Listopia opportunities, supports
            appropriate placement steps, and shares progress information when available. A book
            submission is an initial suitability review, not a promise that the book will be
            accepted or placed on a list.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-brand-ink">No guaranteed outcomes</h2>
          <p className="mt-3">
            Goodreads members decide whether to vote, and list positions can change with member
            activity and Goodreads’ ranking system. BookClimb does not guarantee rankings, vote
            counts, visibility, sales, or permanent positions. Any estimates of timing or scope
            are discussed separately before work begins.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-brand-ink">Your submission</h2>
          <p className="mt-3">
            You are responsible for providing accurate book details and a Goodreads link you are
            authorized to share. Do not submit confidential information that is not needed for
            an initial review.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-brand-ink">Third-party services</h2>
          <p className="mt-3">
            Goodreads and Amazon are third-party services. Their availability, eligibility rules,
            content, and ranking systems are outside BookClimb’s control. BookClimb is
            independently operated and is not affiliated with, endorsed by, or officially
            connected to Goodreads or Amazon.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-brand-ink">Changes and questions</h2>
          <p className="mt-3">
            The scope and any applicable fees for a specific service are confirmed separately
            before work begins. These terms do not create a service purchase or promise of a
            particular result. To ask a question, use the book-review form and include your
            message.
          </p>
        </section>
      </div>
    </article>
  );
}