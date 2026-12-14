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
        "Learn how BookClimb has supported 200+ clients with Goodreads Listopia placements and reader-vote activity, alongside transparent reporting.",
      path: "/results",
    }),
});

function ResultsPage() {
  return (
    <div>
      <section className="bg-brand-ink py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-brand-gold">Experience you can build on</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-primary-foreground sm:text-5xl">
            More Than 200 Authors Have Trusted Us With Their Book Discovery.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/75">
            BookClimb has successfully supported 200+ clients with relevant Goodreads Listopia
            placements and reader-vote activity to help their books gain visibility on relevant
            reading lists.
          </p>
          <div className="mt-10 grid max-w-3xl grid-cols-1 border-t border-primary-foreground/20 sm:grid-cols-3">
            <div className="border-b border-primary-foreground/20 py-5 sm:border-b-0 sm:border-r sm:pr-5">
              <p className="font-display text-4xl text-brand-gold">200+</p>
              <p className="mt-2 text-sm text-primary-foreground/75">clients successfully supported</p>
            </div>
            <div className="border-b border-primary-foreground/20 py-5 sm:border-b-0 sm:border-r sm:px-5">
              <p className="font-display text-xl text-primary-foreground">Listopia placements</p>
              <p className="mt-2 text-sm text-primary-foreground/75">relevant opportunities researched and supported</p>
            </div>
            <div className="py-5 sm:pl-5">
              <p className="font-display text-xl text-primary-foreground">Reader activity</p>
              <p className="mt-2 text-sm text-primary-foreground/75">vote participation monitored with clear updates</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex items-start gap-4 border-l-2 border-brand-gold bg-brand-surface px-5 py-5 sm:px-7">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-purple" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl text-brand-ink">A track record built on relevant opportunities</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                We have supported more than 200 clients with Listopia placements and reader-vote
                activity. Book-specific screenshots, votes, and positions will appear here only
                when matching dated evidence has been provided; none are being represented as
                individually verified on this page today.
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