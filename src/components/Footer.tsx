import { Link } from "react-router-dom";
import { Clock, Mail, MapPin } from "lucide-react";
import { navLinks, shop } from "../data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="mb-8" imgClassName="h-12 w-auto sm:h-14" />
            <p className="label-mono">Basecamp</p>
            <a
              href={shop.phoneHref}
              className="mt-4 block font-heading text-4xl uppercase leading-none tracking-tight transition-colors hover:text-primary sm:text-5xl"
            >
              {shop.phone}
            </a>
            <p className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
              <span>
                {shop.street}
                <br />
                {shop.city}
              </span>
            </p>
            <a
              href={`mailto:${shop.email}`}
              className="mt-3 flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              {shop.email}
            </a>
          </div>
          <div>
            <p className="label-mono">Hours</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {shop.hours.map((entry) => (
                <li
                  key={entry.day}
                  className="flex items-baseline justify-between gap-4 border-b border-border/50 pb-2"
                >
                  <span className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-primary/70" />
                    {entry.day}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/80">
                    {entry.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label-mono">Shop</p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/book" className="text-sm text-primary">
                  Request a quote
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {shop.name}</p>
          <p>{shop.coords}</p>
          <p>Homer · Kachemak Bay · Kenai Peninsula</p>
        </div>
      </div>
    </footer>
  );
}
