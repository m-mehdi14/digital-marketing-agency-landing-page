import Link from "next/link";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border-subtle bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-0 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-10 lg:px-8">
        <input type="checkbox" id="nav-toggle" className="peer sr-only" />
        <div className="flex w-full items-center justify-between md:w-auto">
          <Link
            href="#top"
            className="font-display text-xl tracking-[0.25em] text-text-primary sm:text-2xl"
          >
            {nav.logoWordmark}
            <span
              className="ml-1.5 inline-block h-2 w-2 rounded-sm bg-accent align-middle"
              aria-hidden
            />
          </Link>
          <label
            htmlFor="nav-toggle"
            className="flex cursor-pointer flex-col gap-1.5 p-2 md:hidden"
            aria-label="Toggle navigation menu"
          >
            <span className="h-px w-6 bg-text-primary" />
            <span className="h-px w-6 bg-text-primary" />
            <span className="h-px w-6 bg-text-primary" />
          </label>
        </div>
        <nav
          className={cn(
            "hidden w-full flex-col gap-6 border-t border-border-subtle bg-background pt-6 peer-checked:flex",
            "md:flex md:w-auto md:flex-row md:items-center md:gap-10 md:border-0 md:bg-transparent md:pt-0",
          )}
          aria-label="Main navigation"
        >
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm uppercase tracking-widest text-text-muted transition-colors hover:text-text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="inline-flex w-fit items-center justify-center bg-accent px-5 py-2.5 font-sans text-sm font-medium uppercase tracking-wide text-accent-fg transition-opacity hover:opacity-90"
          >
            {nav.cta}
          </Link>
        </nav>
      </div>
    </header>
  );
}
