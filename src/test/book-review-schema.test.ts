import { describe, expect, it } from "vitest";

import { bookReviewSchema } from "@/lib/book-review-schema";

const validSubmission = {
  authorName: "Jamie Writer",
  email: "jamie@example.com",
  bookTitle: "A Quiet Story",
  goodreadsBookUrl: "https://www.goodreads.com/book/show/12345-a-quiet-story",
  genre: "Mystery",
  shortDescription: "",
  additionalMessage: "",
};

describe("book review submission validation", () => {
  it("accepts a valid Goodreads book submission", () => {
    expect(bookReviewSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("requires a name, valid email, title, and genre", () => {
    expect(bookReviewSchema.safeParse({ ...validSubmission, authorName: " " }).success).toBe(false);
    expect(bookReviewSchema.safeParse({ ...validSubmission, email: "not-an-email" }).success).toBe(false);
    expect(bookReviewSchema.safeParse({ ...validSubmission, bookTitle: " " }).success).toBe(false);
    expect(bookReviewSchema.safeParse({ ...validSubmission, genre: " " }).success).toBe(false);
  });

  it("limits author names to 100 characters", () => {
    expect(bookReviewSchema.safeParse({ ...validSubmission, authorName: "A".repeat(100) }).success).toBe(true);
    expect(bookReviewSchema.safeParse({ ...validSubmission, authorName: "A".repeat(101) }).success).toBe(false);
  });

  it("limits book titles to 200 characters", () => {
    expect(bookReviewSchema.safeParse({ ...validSubmission, bookTitle: "B".repeat(200) }).success).toBe(true);
    expect(bookReviewSchema.safeParse({ ...validSubmission, bookTitle: "B".repeat(201) }).success).toBe(false);
  });

  it("accepts only secure Goodreads book links", () => {
    expect(bookReviewSchema.safeParse({ ...validSubmission, goodreadsBookUrl: "http://www.goodreads.com/book/show/123" }).success).toBe(false);
    expect(bookReviewSchema.safeParse({ ...validSubmission, goodreadsBookUrl: "https://example.com/book/123" }).success).toBe(false);
  });

  it("limits genres to 100 characters", () => {
    expect(bookReviewSchema.safeParse({ ...validSubmission, genre: "G".repeat(100) }).success).toBe(true);
    expect(bookReviewSchema.safeParse({ ...validSubmission, genre: "G".repeat(101) }).success).toBe(false);
  });

  it("limits descriptions to 1,000 characters", () => {
    expect(bookReviewSchema.safeParse({ ...validSubmission, shortDescription: "D".repeat(1000) }).success).toBe(true);
    expect(bookReviewSchema.safeParse({ ...validSubmission, shortDescription: "D".repeat(1001) }).success).toBe(false);
  });

  it("limits additional messages to 1,500 characters", () => {
    expect(bookReviewSchema.safeParse({ ...validSubmission, additionalMessage: "M".repeat(1500) }).success).toBe(true);
    expect(bookReviewSchema.safeParse({ ...validSubmission, additionalMessage: "M".repeat(1501) }).success).toBe(false);
  });
});