import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { bookReviewSchema } from "@/lib/book-review-schema";
import { submitBookReview } from "@/lib/book-review.functions";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageHead({
      title: "Submit Your Book for Review | BookClimb",
      description:
        "Share your book details with BookClimb for an initial Goodreads Listopia suitability review.",
      path: "/contact",
    }),
});

function ContactPage() {
  const submitBook = useServerFn(submitBookReview);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const form = event.currentTarget;
    const validation = bookReviewSchema.safeParse(Object.fromEntries(new FormData(form).entries()));

    if (!validation.success) {
      setFormError(validation.error.issues[0]?.message ?? "Please review the details and try again.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitBook({ data: validation.data });
      if (!result.received) {
        setFormError("We couldn't save your request just now. Please try again.");
        return;
      }
      form.reset();
      setSubmitted(true);
    } catch {
      setFormError("We couldn't save your request just now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <section className="bg-brand-ink py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-brand-gold">Initial suitability review</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-primary-foreground sm:text-5xl">
            Tell Us About Your Book.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/75">
            Share a few details so we can explore relevant Goodreads Listopia opportunities for
            your title. No obligation.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">
          <aside className="max-w-md">
            <p className="eyebrow">What happens next</p>
            <h2 className="mt-3 font-display text-3xl text-brand-ink">Start with the book, not a promise.</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              We review your title, genre, and Goodreads page for potential list fit. Rankings,
              vote totals, and permanent list positions are not guaranteed.
            </p>
            <div className="mt-7 border-l-2 border-brand-gold pl-4">
              <p className="text-sm leading-6 text-foreground">
                Your request is stored for BookClimb’s review. No automated email is sent at this
                time.
              </p>
            </div>
          </aside>

          <div>
            {submitted ? (
              <div className="border border-brand-line bg-brand-surface p-6 sm:p-8" role="status">
                <CheckCircle2 className="h-7 w-7 text-brand-purple" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl text-brand-ink">Your book information has been received.</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  Your details are saved for an initial suitability review. BookClimb does not
                  currently send email confirmations.
                </p>
              </div>
            ) : (
              <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="authorName">
                      Author’s Name <span className="text-brand-purple" aria-hidden="true">*</span>
                    </label>
                    <Input autoComplete="name" id="authorName" maxLength={100} name="authorName" required />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="email">
                      Email Address <span className="text-brand-purple" aria-hidden="true">*</span>
                    </label>
                    <Input autoComplete="email" id="email" maxLength={254} name="email" required type="email" />
                  </div>
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="bookTitle">
                    Book Title <span className="text-brand-purple" aria-hidden="true">*</span>
                  </label>
                  <Input id="bookTitle" maxLength={200} name="bookTitle" required />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="goodreadsBookUrl">
                      Goodreads Book Link <span className="text-brand-purple" aria-hidden="true">*</span>
                    </label>
                    <Input
                      autoCapitalize="none"
                      autoComplete="url"
                      id="goodreadsBookUrl"
                      maxLength={2048}
                      name="goodreadsBookUrl"
                      placeholder="https://www.goodreads.com/book/show/…"
                      required
                      type="url"
                    />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="genre">
                      Book Genre <span className="text-brand-purple" aria-hidden="true">*</span>
                    </label>
                    <Input id="genre" maxLength={100} name="genre" placeholder="Mystery, memoir, fantasy…" required />
                  </div>
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="shortDescription">
                    Short Book Description <span className="text-xs font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <Textarea id="shortDescription" maxLength={1000} name="shortDescription" rows={4} />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="additionalMessage">
                    Additional Message <span className="text-xs font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <Textarea id="additionalMessage" maxLength={1500} name="additionalMessage" rows={3} />
                </div>

                {formError ? (
                  <p className="text-sm font-medium text-destructive" role="alert">{formError}</p>
                ) : null}

                <div className="flex flex-col items-start gap-4 pt-1">
                  <Button className="rounded-sm" disabled={isSubmitting} size="lg" type="submit">
                    {isSubmitting ? "Saving your request…" : "Request My Book Review"}
                    {!isSubmitting ? <ArrowRight aria-hidden="true" /> : null}
                  </Button>
                  <p className="max-w-xl text-xs leading-5 text-muted-foreground">
                    By submitting, you agree that BookClimb may use these details to review your
                    request. See the <a className="underline underline-offset-2" href="/privacy">Privacy Policy</a>.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}