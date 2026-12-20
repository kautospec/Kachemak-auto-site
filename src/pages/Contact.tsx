import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { OutlineLink, PrimaryLink } from "../components/Buttons";
import { PageHero } from "../components/SectionHeading";
import { shop } from "../data/site";

export function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8 lg:pt-24">
      <PageHero kicker="Basecamp" title="Find the" accent="shop" />

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        <a
          href={shop.phoneHref}
          className="group rounded-sm border border-border bg-card p-7 transition-colors hover:border-primary/50"
        >
          <Phone className="h-5 w-5 text-primary" />
          <p className="mt-5 label-mono">Call the shop</p>
          <p className="mt-2 font-heading text-3xl uppercase leading-none tracking-tight group-hover:text-primary">
            {shop.phone}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Fastest way to get an answer on fitment or timing.
          </p>
        </a>
        <a
          href={`mailto:${shop.email}`}
          className="group rounded-sm border border-border bg-card p-7 transition-colors hover:border-primary/50"
        >
          <Mail className="h-5 w-5 text-primary" />
          <p className="mt-5 label-mono">Email</p>
          <p className="mt-2 break-all font-heading text-2xl uppercase leading-none tracking-tight group-hover:text-primary">
            {shop.email}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Send photos of the truck and what you want it to do.
          </p>
        </a>
        <div className="rounded-sm border border-border bg-card p-7">
          <MapPin className="h-5 w-5 text-primary" />
          <p className="mt-5 label-mono">Shop address</p>
          <p className="mt-2 font-heading text-2xl uppercase leading-none tracking-tight">
            {shop.street}
            <br />
            {shop.city}
          </p>
          <a
            href={shop.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary"
          >
            <Navigation className="h-3.5 w-3.5" />
            Get directions
          </a>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div className="rounded-sm border border-border bg-card p-7">
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-primary" />
            <p className="label-mono">Hours</p>
          </div>
          <ul className="mt-5 space-y-3">
            {shop.hours.map((entry) => (
              <li
                key={entry.day}
                className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-3 text-sm"
              >
                <span className="text-foreground/90">{entry.day}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {entry.time}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted-foreground">
            Big builds are scheduled by appointment so the bay is ready when your truck arrives.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-sm border border-border bg-secondary/40 p-7">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl"
            style={{ background: "#00F2FF" }}
          />
          <p className="label-mono relative">Coordinates</p>
          <p className="relative mt-3 font-mono text-lg tracking-wider text-foreground/90">
            {shop.coords}
          </p>
          <p className="relative mt-6 text-sm text-muted-foreground">
            Homer, on the Kenai Peninsula at the edge of Kachemak Bay. Call ahead and we will have
            the bay cleared and the paperwork ready.
          </p>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryLink to="/book" size="sm" className="h-10 px-5">
              Request a quote
              <ArrowUpRight className="ml-2 h-3.5 w-3.5" />
            </PrimaryLink>
            <OutlineLink href={shop.mapUrl} size="sm" className="h-10 px-5" external>
              Open in maps
            </OutlineLink>
          </div>
        </div>
      </div>
    </div>
  );
}
