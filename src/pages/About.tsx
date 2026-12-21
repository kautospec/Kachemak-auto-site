import { BrandStrip } from "../components/BrandStrip";
import { CtaPanel } from "../components/CtaPanel";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { PageHero } from "../components/SectionHeading";
import { photos, pillars, shop } from "../data/site";

export function AboutPage() {
  return (
    <div>
      <div className="mx-auto max-w-7xl px-5 pt-16 lg:px-8 lg:pt-24">
        <PageHero kicker="About the shop" title="Local hands," accent="clean wiring" />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="space-y-5 text-muted-foreground">
            <p className="text-lg text-foreground/90">
              {shop.name} has been wiring trucks, cars and work rigs in Homer since {shop.founded}.
              One bay, one standard: if it is not good enough for our own trucks, it does not go out
              the door.
            </p>
            <p>
              This is a town where a vehicle has to work in the dark, in the snow and in salt spray.
              That shapes what we install. Lights get aimed, not just bolted on. Remote starts get
              tested on a cold morning in the lot. Audio gets tuned with the engine running and the
              road noise in the background.
            </p>
            <p>
              We are a small shop by design. That means you talk to the person doing the work, the
              quote covers the parts and the labor before anything is ordered, and you leave knowing
              how every switch and setting works.
            </p>
            <p>
              Most of our customers are everyday drivers, truck and off-road owners, audio people and
              local businesses with work vehicles. Different rigs, same approach. Homer sits on
              Kachemak Bay, and the work has to hold up on the spit, the Sterling Highway, and the
              gravel that starts as soon as you leave town.
            </p>
          </div>
          <div className="min-h-[320px] overflow-hidden rounded-sm border border-border lg:min-h-full">
            <ResponsiveImage
              src={photos.beamComparison}
              alt="2018 Ford F-150 aimed at a garage door for a Lucas Lighting LED vs factory halogen comparison"
              sizes="(min-width: 1024px) 45vw, 100vw"
              pictureClassName="block h-full min-h-[320px] w-full"
              className="h-full min-h-[320px] w-full object-cover object-[50%_42%]"
            />
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-l border-primary/40 pl-5">
              <h2 className="font-heading text-xl uppercase tracking-wide text-primary">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 rounded-sm border border-border bg-card/60 p-6 sm:p-8">
          <p className="label-mono">Shop details</p>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <div>
              <p className="font-heading text-2xl uppercase tracking-wide">One bay</p>
              <p className="mt-2 text-sm text-muted-foreground">
                By appointment at {shop.street}, {shop.city}.
              </p>
            </div>
            <div>
              <p className="font-heading text-2xl uppercase tracking-wide">Wiring standard</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Soldered, heat-shrunk and loomed. Relays, fuses and weather-sealed connections on
                every circuit that leaves the cab.
              </p>
            </div>
            <div>
              <p className="font-heading text-2xl uppercase tracking-wide">Kenai Peninsula</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Built for Homer winters, coastal salt, and the dark months when a clean beam matters.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <BrandStrip />
      </div>
      <div className="pt-16">
        <CtaPanel />
      </div>
    </div>
  );
}
