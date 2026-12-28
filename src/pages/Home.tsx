import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { BrandStrip } from "../components/BrandStrip";
import { OutlineLink, PrimaryLink, TextLink } from "../components/Buttons";
import { CtaPanel } from "../components/CtaPanel";
import { DealerSeal } from "../components/DealerSeal";
import { AudienceIcon, ServiceIcon } from "../components/Icons";
import { HeroAddressMaps } from "../components/HeroAddressMaps";
import { PhotoSlot } from "../components/PhotoSlot";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SectionHeading } from "../components/SectionHeading";
import {
  audiences,
  homeGallery,
  photos,
  pillars,
  processSteps,
  services,
  shop,
} from "../data/site";

const stats = [
  { label: "Shop", value: "address" },
  { label: "Focus", value: "12-volt" },
  { label: "Bay", value: "By appointment" },
] as const;

export function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <ResponsiveImage
          src={photos.hero}
          alt="2018 Ford F-150 in falling snow at night with crisp white LED headlights"
          sizes="100vw"
          priority
          pictureClassName="absolute inset-0 block h-full w-full"
          className="h-full w-full object-cover object-[58%_46%] brightness-[1.35] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/5" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/88 via-background/35 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-20 sm:pb-20 sm:pt-28 lg:px-8 lg:pb-24 lg:pt-36">
          <p className="label-mono flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            {shop.coords}
          </p>
          <h1 className="mt-6 max-w-3xl font-heading text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
            Remote starts and 12-volt installs in{" "}
            <span className="text-primary text-glow">Homer, AK</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-foreground/80">
            Remote starts, LED headlight conversions, aftermarket lighting, car audio, dash
            cams, reverse cameras, truck accessories and rust prevention, installed right here
            in Homer, Alaska.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrimaryLink to="/book">
              Request a quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </PrimaryLink>
            <OutlineLink href={shop.phoneHref}>
              <Phone className="mr-2 h-4 w-4" />
              {shop.phone}
            </OutlineLink>
          </div>
          <div className="mt-14 flex flex-col gap-8 border-t border-border/70 pt-6 lg:flex-row lg:items-end lg:justify-between">
            <dl className="grid max-w-4xl flex-1 grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`min-w-0 ${stat.value === "address" ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd
                    className={
                      stat.value === "address"
                        ? "mt-2"
                        : "mt-1 font-heading text-sm uppercase leading-tight tracking-wide sm:text-lg lg:text-xl"
                    }
                  >
                    {stat.value === "address" ? <HeroAddressMaps /> : stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <DealerSeal className="h-auto w-[220px] shrink-0 sm:w-[248px] lg:absolute lg:right-8 lg:top-32 lg:z-10" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="The Modification Lab"
            title="What we build"
            body="Six specialties, one bay. Every job is wired, tested and finished the same way we would do it on our own trucks."
          />
          <TextLink to="/services">
            All service details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </TextLink>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const tileSrc = service.tileImage ?? service.image;
            const tileAlt = service.tileImageAlt ?? service.imageAlt ?? service.title;
            const isGraphicCard =
              service.slug === "remote-starts" ||
              service.slug === "aftermarket-lighting" ||
              service.slug === "led-headlight-conversions" ||
              service.slug === "car-audio" ||
              service.slug === "truck-accessories" ||
              service.slug === "rust-prevention";

            return (
              <Link
                key={service.slug}
                to={`/services#${service.slug}`}
                className="group relative flex flex-col bg-card p-6 transition-colors hover:bg-secondary/60"
              >
                <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-sm">
                  {tileSrc ? (
                    <>
                      <ResponsiveImage
                        src={tileSrc}
                        alt={tileAlt}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        pictureClassName="block h-full w-full"
                        className={
                          isGraphicCard
                            ? "h-full w-full object-contain"
                            : "h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                        }
                      />
                      {isGraphicCard ? null : (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                          <span className="absolute left-3 top-3 font-mono text-[10px] tracking-[0.24em] text-primary">
                            {service.number}
                          </span>
                        </>
                      )}
                    </>
                  ) : (
                    <PhotoSlot label={service.title} number={service.number} compact />
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <ServiceIcon name={service.icon} />
                  <h3 className="font-heading text-2xl uppercase leading-none tracking-wide">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors group-hover:text-primary">
                  {service.tagline}
                </span>
              </Link>
            );
          })}
        </div>
        <div className="mt-4 flex flex-col gap-5 rounded-sm border border-border bg-card px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:px-8">
          <div className="shrink-0">
            <p className="label-mono">Not on the list?</p>
            <h3 className="mt-2 font-heading text-3xl uppercase leading-none tracking-wide">
              Ask anyway
            </h3>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Dash cams, backup cameras, block heaters, trailer wiring, dual batteries. If it is
            12-volt and it goes on a truck, we have probably done it.
          </p>
          <Link
            to="/book"
            className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary"
          >
            Send the details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <BrandStrip />

      <section className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <SectionHeading
            kicker="How it runs"
            title="Three steps, no surprises"
            body="We keep the process short because most of our customers are fitting a build around fishing, hunting and work schedules."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
            {processSteps.map((step) => (
              <div key={step.step} className="bg-background p-7">
                <span className="font-mono text-[11px] tracking-[0.28em] text-primary">{step.step}</span>
                <h3 className="mt-4 font-heading text-2xl uppercase tracking-wide">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="border-l border-primary/40 pl-5">
                <h3 className="font-heading text-xl uppercase tracking-wide text-primary">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <SectionHeading
          kicker="Who we work with"
          title="From the daily driver to the work fleet"
          body="Homer runs on trucks. We set up rigs for the commute, the boat launch, the trail and the job site."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience) => (
            <div key={audience.title} className="bg-background p-6">
              <AudienceIcon name={audience.icon} />
              <h3 className="mt-5 font-heading text-xl uppercase leading-tight tracking-wide">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{audience.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Field work"
            title="Built in Homer"
            body="A look at recent installs, from trail lighting to full audio builds."
          />
          <TextLink to="/gallery">
            See the gallery
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </TextLink>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {homeGallery.map((item, index) => (
            <Link
              key={item.id}
              to="/gallery"
              className={`group relative overflow-hidden rounded-sm border border-border ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  index === 0 ? "aspect-[16/10] md:h-full md:min-h-[420px] md:aspect-auto" : "aspect-[16/10]"
                }`}
              >
                {item.src ? (
                  <ResponsiveImage
                    src={item.src}
                    alt={item.alt}
                    sizes={index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                    pictureClassName="absolute inset-0 block h-full w-full"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <PhotoSlot label={item.caption} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80">
                  {item.caption}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="pt-16">
        <CtaPanel />
      </div>
    </>
  );
}
