CREATE TABLE public.book_review_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL CHECK (char_length(btrim(author_name)) BETWEEN 1 AND 100),
  email TEXT NOT NULL CHECK (char_length(btrim(email)) BETWEEN 3 AND 254),
  book_title TEXT NOT NULL CHECK (char_length(btrim(book_title)) BETWEEN 1 AND 200),
  goodreads_book_url TEXT NOT NULL CHECK (char_length(btrim(goodreads_book_url)) BETWEEN 1 AND 2048),
  genre TEXT NOT NULL CHECK (char_length(btrim(genre)) BETWEEN 1 AND 100),
  short_description TEXT CHECK (char_length(short_description) <= 1000),
  additional_message TEXT CHECK (char_length(additional_message) <= 1500),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT ALL ON public.book_review_submissions TO service_role;
ALTER TABLE public.book_review_submissions ENABLE ROW LEVEL SECURITY;