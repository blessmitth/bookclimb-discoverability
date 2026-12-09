import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ListChecks, Search, Vote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/how-it-works")({
  component: HowItWorksPage,
  head: () =>
    pageHead({
      title: "How BookClimb Works | Goodreads Listopia Support",
      description:
        "See the four-step BookClimb process: submit a title, research suitable lists, support placement, and monitor reader activity.",
      path: "/how-it-works",
    }),
});

const process = [
  {
    number: "01",
    icon: BookOpen,
    title: "Submit your book",
    copy: "Share the book title, Goodreads book link, genre, short description, and any context that may help us understand its audience.",
  },
  {
    number: "02",
    icon: Search,
    title: "Research relevant Listopia lists",
    copy: "We look for lists where the book's genre, themes, and readership may be a suitable match. A match is reviewed, not assumed.",
  },
  {
    number: "03",
    icon: ListChecks,
    title: "Support appropriate placement",
    copy: "We assist with the applicable listing process. If placement is completed, we share available evidence and the date it was captured.",
  },
  {
    number: "04",
    icon: Vote,
    title: "Monitor reader activity",
    copy: "Goodreads members may vote for books on eligible lists. We monitor visible list activity and share progress updates.",
  },
];

function HowItWorksPage() {
  return (
    <div>
      <section className="bg-brand-surface py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow">A practical process</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-brand-ink sm:text-5xl">
            A Simple Process to Improve Your Book’s Discoverability.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            BookClimb starts with fit. We research possible list opportunities, support the
            appropriate steps, and report progress without promising a ranking or vote count.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <ol className="mx-auto grid w-full max-w-7xl gap-0 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          {process.map(({ number, icon: Icon, title, copy }) => (
            <li className="grid grid-cols-[44px_minmax(0,1fr)] gap-5 border-b border-brand-line py-7 first:border-t sm:gap-7 sm:px-5 lg:min-h-56 lg:first:pl-0 lg:nth-[2n+1]:border-r lg:nth-[2n+1]:pl-0" key={number}>
              <span className="font-display text-sm text-brand-purple">{number}</span>
              <div>
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-brand-gold-ink" aria-hidden="true" />
                  <h2 className="font-display text-2xl text-brand-ink">{title}</h2>
                </div>
                <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-brand-line bg-brand-ink py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">
          <div>
            <p className="eyebrow text-brand-gold">How votes work</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-primary-foreground">
              Readers decide. List activity changes.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-primary-foreground/75">
            <p>
              Goodreads members can vote for books on eligible lists. As votes and other list
              activity change, a book’s relative position may change too.
            </p>
            <p>
              BookClimb can identify relevant opportunities and monitor visible progress, but we
              cannot control reader participation or Goodreads ranking behavior. Rankings, votes,
              and list positions are never guaranteed or permanent.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <p className="eyebrow">Start with fit</p>
            <h2 className="mt-3 font-display text-3xl text-brand-ink">Share your book for an initial review.</h2>
          </div>
          <Button asChild size="lg" className="rounded-sm">
            <Link to="/contact">Get Your Book Reviewed <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}