import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () =>
    pageHead({
      title: "Frequently Asked Questions | BookClimb",
      description:
        "Answers about Goodreads Listopia, book eligibility, votes, placement evidence, review timing, and getting started with BookClimb.",
      path: "/faq",
    }),
});

const questions = [
  {
    question: "What is Goodreads Listopia?",
    answer:
      "Listopia is Goodreads’ collection of reader-facing lists that bring books together by topic, genre, theme, or interest. Members can browse and vote on eligible lists.",
  },
  {
    question: "How can Listopia help readers discover my book?",
    answer:
      "A relevant list can create another place for readers browsing that topic to encounter your book. It does not guarantee discovery, clicks, sales, or a particular position.",
  },
  {
    question: "Does my book need to be published on Goodreads?",
    answer:
      "A Goodreads book page usually helps us review a title and its fit. Share the link you have, and we can include its availability in the initial suitability review.",
  },
  {
    question: "Can you help identify lists relevant to my genre?",
    answer:
      "Yes. We research potential lists based on your book’s genre, themes, and intended readers, then explain which opportunities appear relevant.",
  },
  {
    question: "How does the voting process work?",
    answer:
      "Goodreads members can vote for books on eligible lists. Positions may change as votes and other list activity change; BookClimb cannot control member participation or Goodreads’ ranking system.",
  },
  {
    question: "Can you guarantee my book will reach the top?",
    answer:
      "No. We do not guarantee rankings, vote totals, or permanent top positions. List outcomes depend on Goodreads members and list activity.",
  },
  {
    question: "Will I receive proof of placement?",
    answer:
      "For a placement we complete, we provide available evidence such as the list title, a screenshot, and the date it was captured. Vote counts or positions are included only when verified.",
  },
  {
    question: "How long does the process take?",
    answer:
      "Timing depends on the book, list eligibility, and the work involved. We confirm the expected scope after the initial review; we do not promise a fixed ranking or outcome date.",
  },
  {
    question: "Can I submit multiple books?",
    answer:
      "Yes. Submit each title with its own Goodreads book link and genre so we can review its fit separately.",
  },
  {
    question: "How do I get started?",
    answer:
      "Share your name, email, book title, Goodreads link, and genre through the book-review form. BookClimb will store the request for an initial suitability review.",
  },
];

function FaqPage() {
  return (
    <div>
      <section className="bg-brand-surface py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow">Frequently asked questions</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-brand-ink sm:text-5xl">
            Clear Answers About Book Discovery.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Learn what Listopia can offer, how Goodreads members affect list activity, and what
            BookClimb can—and cannot—promise.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.6fr_1.4fr] lg:px-10">
          <div>
            <p className="eyebrow">Questions, answered</p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              If your book has a particular genre or audience, you can include that context with
              your submission.
            </p>
          </div>
          <Accordion className="border-t border-brand-line" collapsible type="single">
            {questions.map(({ question, answer }, index) => (
              <AccordionItem className="border-brand-line" key={question} value={`faq-${index}`}>
                <AccordionTrigger className="py-5 text-left text-base hover:no-underline">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="max-w-3xl pb-5 text-sm leading-6 text-muted-foreground">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="border-t border-brand-line bg-brand-surface py-14">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <h2 className="font-display text-2xl text-brand-ink">Ready to share your book?</h2>
          <Button asChild className="rounded-sm">
            <Link to="/contact">Request a book review <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}