import { z } from "zod";

export const bookReviewSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254, "Email must be 254 characters or fewer.")
    .email("Enter a valid email address."),
  bookTitle: z
    .string()
    .trim()
    .min(1, "Enter your book title.")
    .max(200, "Book title must be 200 characters or fewer."),
  goodreadsBookUrl: z
    .string()
    .trim()
    .min(1, "Enter your Goodreads book link.")
    .max(2048, "The link is too long.")
    .url("Enter a valid Goodreads book link.")
    .refine((value) => {
      try {
        const url = new URL(value);
        const hostname = url.hostname.toLowerCase();
        return (
          url.protocol === "https:" &&
          (hostname === "goodreads.com" || hostname.endsWith(".goodreads.com"))
        );
      } catch {
        return false;
      }
    }, "Use a secure Goodreads.com book link."),
  genre: z
    .string()
    .trim()
    .min(1, "Enter your book's genre.")
    .max(100, "Genre must be 100 characters or fewer."),
  shortDescription: z.string().trim().max(1000, "Description must be 1,000 characters or fewer.").default(""),
  additionalMessage: z.string().trim().max(1500, "Message must be 1,500 characters or fewer.").default(""),
});

export type BookReviewSubmission = z.infer<typeof bookReviewSchema>;