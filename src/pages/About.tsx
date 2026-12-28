import { BrandStrip } from "../components/BrandStrip";
import { CtaPanel } from "../components/CtaPanel";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { PageHero } from "../components/SectionHeading";
import { photos, pillars, shop } from "../data/site";

export function AboutPage() {
  return (
    <div>
      <div className="mx-auto max-w-7xl px-5 pt-16 lg:px-8 lg:pt-24">
        <PageHero kicker="About the shop" title="Meet the" accent="Owner" />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="space-y-5 text-muted-foreground">
            <p className="text-lg text-foreground/90">
              I'm Kyler Mahoney — born and raised right here in Homer, Alaska, and the owner behind
              Kachemak Auto Specialties.
            </p>
            <p>
              I've been into customizing vehicles for as far back as I can remember, and I've always
              been obsessed with one standard: making aftermarket upgrades feel OEM+. Subtle, classy,
              and as clean as possible — where the wiring is tucked, loomed, and weather-sealed, the
              switches look like they belong in the dash, and nothing looks hacked together or out of
              place.
            </p>
            <p>
              Living on the Southern Peninsula means your rig has to work in the dark, in the snow,
              on salty winter roads, and on rough gravel in the summer. That's why I don't cut
              corners on the details — headlights aimed accurately instead of just bolted on, remote
              starts programmed cleanly so they never throw a dash light, audio and electronics
              integrated cleanly with your factory controls, and underbody protection applied to hold
              up through Alaska winters.
            </p>
            <p>
              At Kachemak Auto Specialties, every vehicle that comes in gets held to one simple
              standard: if it isn't clean enough for my own truck, it doesn't roll out of the bay.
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
