import Link from "next/link";
import { footer, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-divider bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl tracking-[0.25em] text-text-primary">
            {nav.logoWordmark}
            <span
              className="ml-1.5 inline-block h-2 w-2 rounded-sm bg-accent align-middle"
              aria-hidden
            />
          </p>
          <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-text-muted">
            {footer.tagline}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {footer.columns.services.title}
          </p>
          <ul className="mt-4 space-y-3">
            {footer.columns.services.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="font-sans text-sm text-text-primary transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {footer.columns.company.title}
          </p>
          <ul className="mt-4 space-y-3">
            {footer.columns.company.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="font-sans text-sm text-text-primary transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {footer.columns.contact.title}
          </p>
          <p className="mt-4 font-sans text-sm text-text-primary">
            <a
              href={`mailto:${footer.columns.contact.email}`}
              className="transition-colors hover:text-accent"
            >
              {footer.columns.contact.email}
            </a>
          </p>
          <p className="mt-2 font-sans text-sm text-text-muted">
            {footer.columns.contact.location}
          </p>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t border-divider pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-xs text-text-muted">
          © {footer.copyrightYear} {footer.copyrightHolder}. All rights reserved.
        </p>
        <ul className="flex flex-wrap gap-6">
          {footer.legal.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="font-sans text-xs text-text-muted transition-colors hover:text-text-primary"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
