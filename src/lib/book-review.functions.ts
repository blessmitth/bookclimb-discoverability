import { createServerFn } from "@tanstack/react-start";

import { bookReviewSchema } from "./book-review-schema";

export const submitBookReview = createServerFn({ method: "POST" })
  .inputValidator((input) => bookReviewSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("book_review_submissions").insert({
      author_name: data.authorName,
      email: data.email,
      book_title: data.bookTitle,
      goodreads_book_url: data.goodreadsBookUrl,
      genre: data.genre,
      short_description: data.shortDescription,
      additional_message: data.additionalMessage,
    });

    if (error) {
      console.error("BookClimb submission storage failed", { code: error.code });
      throw new Error("We couldn't save your request just now. Please try again.");
    }

    return { received: true };
  });