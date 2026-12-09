import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, ImagePlus, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { caseStudies } from "@/data/case-studies";
import { listopiaExamples } from "@/data/listopia-examples";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/results")({
  component: ResultsPage,
  head: () =>
    pageHead({
      title: "Results and Case Studies | BookClimb",
      description:
        "Review BookClimb’s transparent evidence standards and user-supplied Goodreads Listopia research examples.",
      path: "/results",
    }),
});

function ResultsPage() {
  return (
    <div>
      <section className="bg-brand-ink py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-brand-gold">Proof of work</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-primary-foreground sm:text-5xl">
            Real Placements. Visible Progress. Verifiable Results.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/75">
            Evidence matters. BookClimb only presents completed placements when the book, list,
            screenshot, and capture date can be verified.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex items-start gap-4 border-l-2 border-brand-gold bg-brand-surface px-5 py-5 sm:px-7">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-purple" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl text-brand-ink">No results have been published yet</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                There are no verified case studies or placement screenshots available to show. We
                will not fill this space with invented books, votes, rankings, or testimonials.
              </p>
            </div>
          </div>

          {caseStudies.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {caseStudies.map((study) => (
                <article className="border border-brand-line bg-card" key={`${study.bookTitle}-${study.listTitle}`}>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        aria-label={`View placement screenshot for ${study.bookTitle}`}
                        className="h-auto w-full rounded-none p-0"
                        variant="ghost"
                      >
                        <img
                          alt={`Verified Goodreads Listopia placement evidence for ${study.bookTitle}`}
                          className="aspect-[16/10] w-full object-contain bg-brand-surface"
                          src={study.evidenceImage}
                        />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl">
                      <DialogTitle>{study.bookTitle} — placement evidence</DialogTitle>
                      <DialogDescription>{study.listTitle}</DialogDescription>
                      <img
                        alt={`Expanded placement evidence for ${study.bookTitle}`}
                        className="max-h-[75vh] w-full object-contain"
                        src={study.evidenceImage}
                      />
                    </DialogContent>
                  </Dialog>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-purple">
                      {study.listTitle}
                    </p>
                    <h2 className="mt-2 font-display text-xl text-brand-ink">{study.bookTitle}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{study.authorName}</p>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                      {typeof study.verifiedPosition === "number" ? (
                        <span>Position verified: {study.verifiedPosition}</span>
                      ) : null}
                      {typeof study.verifiedVotes === "number" ? (
                        <span>Votes verified: {study.verifiedVotes}</span>
                      ) : null}
                      <span>Evidence captured: {study.capturedAt}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          <div className="mt-16 border-t border-brand-line pt-10">
            <div className="max-w-3xl">
              <p className="eyebrow">Research examples, not results</p>
              <h2 className="mt-3 font-display text-3xl text-brand-ink">Potential Listopia starting points</h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                These Goodreads links were supplied for initial research. They are not verified
                placements, endorsements, eligibility checks, or promises that a list is currently
                suitable for a particular book.
              </p>
            </div>
            <ul className="mt-7 grid gap-x-8 md:grid-cols-2">
              {listopiaExamples.map((example) => (
                <li className="border-t border-brand-line py-4" key={example.url}>
                  <a
                    className="group flex items-start justify-between gap-4 text-sm font-medium text-foreground transition-colors hover:text-brand-purple"
                    href={example.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span className="min-w-0">{example.title}</span>
                    <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand-purple" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-start gap-3 border border-brand-line p-4">
              <ImagePlus className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold-ink" aria-hidden="true" />
              <p className="text-xs leading-5 text-muted-foreground">
                Goodreads list positions and votes can change as members participate. Any future
                evidence will be dated and presented as a point-in-time view.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}