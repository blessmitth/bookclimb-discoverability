import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  ListChecks,
  Search,
  ShieldCheck,
  Users,
  Vote,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { listopiaExamples } from "@/data/listopia-examples";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () =>
    pageHead({
      title: "BookClimb | Help Readers Discover Your Book",
      description:
        "Explore relevant Goodreads Listopia opportunities for your book with research, placement support, and transparent progress updates.",
      path: "/",
    }),
});

const challenges = [
  {
    icon: Search,
    title: "Low book discoverability",
    copy: "A strong story can still be hard to find when readers do not yet know its title or author.",
  },
  {
    icon: Users,
    title: "Limited reader exposure",
    copy: "New releases compete with thousands of books for attention across crowded genres.",
  },
  {
    icon: Compass,
    title: "A tough path to stand out",
    copy: "Readers need relevant places to encounter a book that matches what they already enjoy.",
  },
];

const steps = [
  {
    number: "01",
    icon: BookOpen,
    title: "Submit your book",
    copy: "Share the title, Goodreads book link, genre, and a short description.",
  },
  {
    number: "02",
    icon: Search,
    title: "Research relevant lists",
    copy: "We look for Listopia lists that fit your book's genre, themes, and intended readers.",
  },
  {
    number: "03",
    icon: ListChecks,
    title: "Support suitable placement",
    copy: "We assist with appropriate listing steps and share verifiable evidence when placement is completed.",
  },
  {
    number: "04",
    icon: Vote,
    title: "Follow reader activity",
    copy: "Goodreads members choose whether to vote. We monitor visible progress and share updates.",
  },
];

const audiences = [
  "Independent authors",
  "First-time authors",
  "Self-published writers",
  "Established writers",
  "Fiction and nonfiction authors",
  "Publishers and small presses",
];

const principles = [
  "Genre-relevant list research",
  "Transparent placement reporting",
  "Verifiable evidence when work is completed",
  "Progress monitoring and clear updates",
  "No unrealistic ranking promises",
];

const discoverySteps = [
  { number: "01", label: "A book that fits the list", active: true },
  { number: "02", label: "Reader adds a vote", active: false },
  { number: "03", label: "Position may shift", active: false },
];

function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-brand-line bg-background">
        <div className="mx-auto grid min-h-[620px] w-full max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-20">
          <div className="relative z-10 animate-rise">
            <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-purple">
              <span className="h-2 w-2 rounded-full bg-brand-gold" />
              Book discovery, with a plan
            </p>
            <h1 className="max-w-2xl text-4xl leading-[1.08] text-brand-ink sm:text-5xl lg:text-6xl">
              Your Book Deserves to Be Discovered. Let’s Put It Where Readers Are Looking.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Help more readers discover your book through relevant Goodreads Listopia lists. We
              research suitable opportunities, support appropriate placement, and track visible
              progress—without promising rankings or votes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="rounded-sm px-6">
                <Link to="/contact">
                  Get Your Book Reviewed <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-sm px-6">
                <Link to="/results">See Our Results</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              An initial suitability review. No obligation.
            </p>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 border-t border-brand-line pt-5">
              <div>
                <p className="font-display text-2xl text-brand-purple">200+</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">clients supported</p>
              </div>
              <div>
                <p className="font-display text-2xl text-brand-purple">Listopia</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">focused expertise</p>
              </div>
              <div>
                <p className="font-display text-2xl text-brand-purple">Reader-led</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">votes and rankings</p>
              </div>
            </div>
          </div>

          <div
            aria-label="Illustration of a book being discovered through a themed reader list"
            className="relative mx-auto flex min-h-[390px] w-full max-w-[540px] items-center justify-center sm:min-h-[470px]"
            role="img"
          >
            <div className="absolute left-[3%] top-[14%] flex items-center gap-2 rounded-sm border border-brand-line bg-card px-4 py-3 shadow-sm">
              <Compass className="h-4 w-4 text-brand-purple" aria-hidden="true" />
              <span className="text-sm font-medium text-foreground">Genre-relevant discovery</span>
            </div>
            <div className="absolute right-[5%] top-[13%] h-20 w-20 border border-brand-gold/60" />
            <div className="relative z-10 mt-10 grid w-full grid-cols-[0.8fr_1.2fr] items-center gap-3 sm:gap-5">
              <div className="relative mx-auto flex aspect-[0.68] w-full max-w-[190px] flex-col justify-between overflow-hidden bg-brand-ink p-5 text-primary-foreground shadow-xl sm:p-6">
                <div className="absolute left-0 top-0 h-full w-2 bg-brand-purple" />
                <div className="pl-2">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-brand-gold">
                    An illustrative cover
                  </span>
                  <h2 className="mt-6 font-display text-2xl leading-tight sm:text-3xl">
                    Your story,
                    <br />
                    found.
                  </h2>
                </div>
                <div className="pl-2">
                  <div className="mb-2 h-px w-12 bg-brand-gold" />
                  <p className="text-xs uppercase tracking-[0.16em] text-primary-foreground/70">
                    BookClimb
                  </p>
                </div>
              </div>

              <div className="-ml-1 border border-brand-line bg-card shadow-xl sm:-ml-0">
                <div className="flex items-center justify-between border-b border-brand-line px-4 py-3 sm:px-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-purple">
                      Listopia · illustration
                    </p>
                    <p className="mt-1 font-display text-base text-brand-ink sm:text-lg">
                      Stories for curious readers
                    </p>
                  </div>
                  <ListChecks className="h-5 w-5 shrink-0 text-brand-purple" aria-hidden="true" />
                </div>
                {discoverySteps.map(({ number, label, active }) => (
                  <div
                    className="grid grid-cols-[32px_minmax(0,1fr)_20px] items-center gap-3 border-b border-brand-line px-4 py-4 last:border-b-0 sm:px-5"
                    key={number}
                  >
                    <span
                      className={`grid h-8 w-8 place-items-center text-xs font-semibold ${
                        active ? "bg-brand-purple-soft text-brand-purple" : "bg-brand-surface text-muted-foreground"
                      }`}
                    >
                      {number}
                    </span>
                    <span className="min-w-0 text-sm font-medium text-foreground">{label}</span>
                    {active ? (
                      <Check className="h-4 w-4 text-brand-purple" aria-hidden="true" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    )}
                  </div>
                ))}
                <p className="border-t border-brand-line px-4 py-3 text-xs leading-5 text-muted-foreground sm:px-5">
                  List positions change with Goodreads member activity. This is not a placement
                  screenshot.
                </p>
              </div>
            </div>
            <div className="absolute bottom-[5%] left-[5%] flex items-center gap-3 border-l-2 border-brand-gold pl-3">
              <span className="text-sm leading-5 text-muted-foreground">
                A new path from<br />
                <span className="font-medium text-foreground">reader to book</span>
              </span>
              <ArrowRight className="h-4 w-4 text-brand-gold-ink" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-surface py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="eyebrow">The visibility gap</p>
              <h2 className="section-title mt-3 max-w-xl">
                Published Your Book, But Struggling to Get It Noticed?
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
              Writing and publishing are only part of the journey. The next challenge is making
              sure the right readers can find your book among the many titles competing for their
              attention.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {challenges.map(({ icon: Icon, title, copy }, index) => (
              <article className="border border-brand-line bg-background p-6 sm:p-7" key={title}>
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center bg-brand-purple-soft text-brand-purple">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-7 font-display text-xl text-brand-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
          <div className="mt-7 flex flex-col justify-between gap-5 border-l-2 border-brand-gold bg-background px-5 py-5 sm:flex-row sm:items-center sm:px-7">
            <p className="max-w-3xl text-sm leading-6 text-foreground">
              Goodreads Listopia lists give readers another way to browse by genre and interest.
              Relevant placement can create an additional opportunity to be discovered.
            </p>
            <Button asChild variant="link" className="h-auto shrink-0 justify-start px-0 text-brand-purple">
              <Link to="/how-it-works">
                How the process works <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="max-w-xl">
              <p className="eyebrow">A clearer path forward</p>
              <h2 className="section-title mt-3">A Simple Process to Improve Your Book’s Discoverability</h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                Start with a suitability review. If your book fits relevant lists, we explain the
                next steps and share evidence of work completed.
              </p>
              <Button asChild className="mt-7 rounded-sm">
                <Link to="/how-it-works">
                  Explore the process <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ol className="grid gap-0 border-t border-brand-line sm:grid-cols-2">
              {steps.map(({ number, icon: Icon, title, copy }) => (
                <li className="border-b border-brand-line py-6 sm:px-6 sm:first:pl-0 sm:nth-[2n+1]:border-r sm:nth-[2n+1]:pl-0" key={number}>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm text-brand-purple">{number}</span>
                    <Icon className="h-4 w-4 text-brand-gold-ink" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-brand-ink">{title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-line bg-brand-ink py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-10">
          <div>
            <p className="eyebrow text-brand-gold">Evidence before claims</p>
            <h2 className="section-title mt-3 text-primary-foreground">
              Real Placements. Visible Progress. Verifiable Results.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-primary-foreground/75">
              We only publish a case study when its book, list, and dated placement evidence can be
              verified. No sample rankings or invented screenshots.
            </p>
            <Button asChild variant="outline" className="mt-7 rounded-sm border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Link to="/results">
                View results and examples <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="border border-primary-foreground/20 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold">
              Verified case studies
            </p>
            <h3 className="mt-4 font-display text-2xl text-primary-foreground">
              Evidence library in progress
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-primary-foreground/70">
              No completed placements have been provided for publication yet. This space will show
              genuine book covers, list titles, screenshots, dates, and only verified vote or
              position details.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow">Reader-led discovery</p>
              <h2 className="section-title mt-3">Meet Readers Where They Already Discover Books.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                Listopia helps readers explore books gathered around genres, themes, and interests.
                A relevant list can give a book another place to be encountered.
              </p>
            </div>
            <div className="grid gap-0 border-y border-brand-line">
              {[
                ["01", "Browse", "A reader explores a list that matches an interest."],
                ["02", "Discover", "A suitable book appears alongside related titles."],
                ["03", "Participate", "Goodreads members may vote; list positions can change with activity."],
              ].map(([number, label, copy]) => (
                <div className="grid grid-cols-[42px_100px_minmax(0,1fr)] items-start gap-3 border-b border-brand-line py-5 last:border-0 sm:grid-cols-[48px_130px_minmax(0,1fr)]" key={number}>
                  <span className="font-display text-sm text-brand-purple">{number}</span>
                  <span className="font-semibold text-brand-ink">{label}</span>
                  <span className="text-sm leading-6 text-muted-foreground">{copy}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-surface py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">Who we help</p>
              <h2 className="section-title mt-3">For Authors at Every Stage of the Journey.</h2>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                Each title is reviewed on its own genre, themes, Goodreads listing, and reader fit.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {audiences.map((audience) => (
                <div className="flex min-h-14 items-center gap-3 border border-brand-line bg-background px-4" key={audience}>
                  <Check className="h-4 w-4 shrink-0 text-brand-purple" aria-hidden="true" />
                  <span className="min-w-0 text-sm font-medium text-foreground">{audience}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
          <div>
            <p className="eyebrow">The BookClimb difference</p>
            <h2 className="section-title mt-3">More Than Book Placement. A Focus on Reader Discovery.</h2>
          </div>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {principles.map((principle) => (
              <div className="flex items-start gap-3 border-t border-brand-line pt-4" key={principle}>
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple" aria-hidden="true" />
                <p className="text-sm leading-6 text-foreground">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-brand-line bg-brand-surface py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Good to know</p>
              <h2 className="section-title mt-3">A Few Questions, Clearly Answered.</h2>
              <Button asChild variant="link" className="mt-5 h-auto justify-start px-0 text-brand-purple">
                <Link to="/faq">
                  Browse all questions <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-0 border-t border-brand-line">
              <details className="group border-b border-brand-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                  Can you guarantee that my book will reach the top?
                  <span className="text-brand-purple transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                  No. Goodreads members control voting, and list positions can change as activity changes.
                </p>
              </details>
              <details className="group border-b border-brand-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                  Will I receive proof of placement?
                  <span className="text-brand-purple transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                  When a placement is completed, we share available evidence and the date it was captured.
                </p>
              </details>
              <details className="group border-b border-brand-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                  How do I get started?
                  <span className="text-brand-purple transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                  Share your title and Goodreads book link for an initial suitability review.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow">Your next step</p>
            <h2 className="section-title mt-3">Ready to Give Your Book More Opportunities to Be Discovered?</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Let’s explore suitable Goodreads Listopia opportunities for your title. Start by
              sharing a few book details for an initial suitability review.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button asChild size="lg" className="rounded-sm">
              <Link to="/contact">Submit Your Book for Review <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-sm">
              <Link to="/about">Meet BookClimb</Link>
            </Button>
          </div>
        </div>
      </section>
      <p className="sr-only">Potential list examples supplied by BookClimb: {listopiaExamples.length}.</p>
    </div>
  );
}