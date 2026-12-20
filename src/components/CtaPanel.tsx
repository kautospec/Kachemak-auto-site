import { ArrowRight, Phone } from "lucide-react";
import { shop } from "../data/site";
import { OutlineLink, PrimaryLink } from "./Buttons";

export function CtaPanel() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
      <div className="relative overflow-hidden rounded-sm border border-primary/25 bg-card px-6 py-14 sm:px-12">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{ background: "#00F2FF" }}
        />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="label-mono">Next opening</p>
            <h2 className="mt-3 font-heading text-4xl uppercase leading-[1.02] tracking-tight sm:text-5xl">
              Tell us the truck.
              <br />
              We will handle the rest.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Send the year, make, model and what you want it to do. We come back with a real quote
              and a date in the bay.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <PrimaryLink to="/book">
              Request a quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </PrimaryLink>
            <OutlineLink href={shop.phoneHref}>
              <Phone className="mr-2 h-4 w-4" />
              {shop.phone}
            </OutlineLink>
          </div>
        </div>
      </div>
    </section>
  );
}
