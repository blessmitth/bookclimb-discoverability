import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, ShieldCheck, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    pageHead({
      title: "About BookClimb | A More Discoverable Path for Books",
      description:
        "Learn how BookClimb helps authors explore genre-relevant Goodreads Listopia opportunities with transparent reporting.",
      path: "/about",
    }),
});

const values = [
  {
    icon: Compass,
    title: "Relevance first",
    copy: "We look for lists whose subject, genre, and readership make sense for the book being reviewed.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence over hype",
    copy: "Completed work is reported with verifiable details. Rankings and votes are never presented as guaranteed outcomes.",
  },
  {
    icon: Users,
    title: "Readers stay in control",
    copy: "Goodreads members decide whether to vote. Our work is about making relevant discovery opportunities easier to find.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="bg-brand-ink py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-brand-gold">About BookClimb</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-primary-foreground sm:text-5xl">
            Helping Great Books Find More of the Right Readers.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/75">
            BookClimb is an independent book discoverability service focused on relevant Goodreads
            Listopia opportunities, clear reporting, and genuine reader participation.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <p className="eyebrow">Why we exist</p>
            <h2 className="section-title mt-3">A Published Book Still Needs a Path to Discovery.</h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-muted-foreground">
            <p>
              Authors invest time, care, and imagination in a book. Publishing it does not
              automatically put it in front of readers who would enjoy it.
            </p>
            <p>
              BookClimb helps authors explore one practical discovery channel: Goodreads Listopia
              lists. We research potential fits, support appropriate placement, and report visible
              progress with clear limits on what can—and cannot—be promised.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-line bg-brand-surface py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, copy }) => (
              <article className="border border-brand-line bg-background p-6 sm:p-7" key={title}>
                <Icon className="h-5 w-5 text-brand-purple" aria-hidden="true" />
                <h2 className="mt-6 font-display text-2xl text-brand-ink">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
          <div className="max-w-3xl">
            <BookOpen className="h-6 w-6 text-brand-gold-ink" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl leading-tight text-brand-ink">
              Built for independent authors, self-published writers, and publishers.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Fiction and nonfiction titles are considered individually based on their themes and
              reader fit.
            </p>
          </div>
          <Button asChild className="rounded-sm">
            <Link to="/contact">Share your book <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}