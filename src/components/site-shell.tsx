import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import bookclimbLogo from "@/assets/bookclimb-logo-transparent.png.asset.json";

const navigation = [
  { to: "/how-it-works", label: "How It Works" },
  { to: "/results", label: "Results" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-30 border-b border-brand-line bg-background text-foreground">
      <div className="mx-auto grid min-h-[76px] w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-8 lg:flex lg:justify-between lg:px-10">
        <Link
          aria-label="BookClimb home"
          className="flex min-w-0 items-center"
          onClick={() => setMenuOpen(false)}
          to="/"
        >
          <img
            alt="BookClimb — Helping Great Books Get Discovered"
            className="h-10 w-40 object-contain sm:h-12 sm:w-48"
            src={bookclimbLogo.url}
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="sm" variant="secondary" className="rounded-sm">
            <Link to="/contact">Submit Your Book <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm" variant="secondary" className="rounded-sm px-3">
            <Link to="/contact">Submit</Link>
          </Button>
          <Button
            aria-controls="mobile-site-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="shrink-0 text-foreground hover:bg-brand-surface hover:text-foreground"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            variant="ghost"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="grid gap-1 border-t border-brand-line bg-background px-5 py-3 lg:hidden"
          id="mobile-site-navigation"
        >
          {navigation.map((item) => (
            <Link
              className="min-h-11 flex items-center border-b border-brand-line py-2 text-sm font-medium text-foreground/85 last:border-0"
              key={item.to}
              onClick={() => setMenuOpen(false)}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-line bg-brand-surface text-foreground">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 border-b border-brand-line pb-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
          <div className="max-w-sm">
            <Link aria-label="BookClimb home" className="inline-flex" to="/">
              <img
                alt="BookClimb — Helping Great Books Get Discovered"
                className="h-12 w-48 object-contain"
                src={bookclimbLogo.url}
              />
            </Link>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Practical Goodreads Listopia research and placement support for books that deserve
              more opportunities to be discovered.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase text-brand-purple">Explore</h2>
            <ul className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <li><Link className="hover:text-foreground" to="/about">About Us</Link></li>
              <li><Link className="hover:text-foreground" to="/how-it-works">How It Works</Link></li>
              <li><Link className="hover:text-foreground" to="/results">Results and Case Studies</Link></li>
              <li><Link className="hover:text-foreground" to="/faq">Frequently Asked Questions</Link></li>
              <li><Link className="hover:text-foreground" to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase text-brand-purple">Policies</h2>
            <ul className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <li><Link className="hover:text-foreground" to="/privacy">Privacy Policy</Link></li>
              <li><Link className="hover:text-foreground" to="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="grid gap-4 pt-6 sm:grid-cols-[1fr_auto] sm:items-start">
          <p className="max-w-4xl text-xs leading-5 text-muted-foreground">
            BookClimb is independently operated and is not affiliated with, endorsed by, sponsored
            by, or officially connected to Goodreads or Amazon.
          </p>
          <p className="text-xs text-muted-foreground">© 2026 BookClimb</p>
        </div>
      </div>
    </footer>
  );
}