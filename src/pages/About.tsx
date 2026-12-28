import { BrandStrip } from "../components/BrandStrip";
import { CtaPanel } from "../components/CtaPanel";
import { ShieldCheckIcon } from "../components/DealerSeal";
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
            <div className="overflow-hidden rounded-sm border border-border">
              <ResponsiveImage
                src={photos.ownerPortrait}
                alt="Kyler Mahoney, owner of Kachemak Auto Specialties, on a ridge above the Kenai Peninsula in Alaska"
                sizes="(min-width: 1024px) 50vw, 100vw"
                pictureClassName="block w-full"
                className="h-auto w-full"
              />
            </div>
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
            <p className="border-l border-primary/50 pl-4 text-sm leading-relaxed text-foreground/85">
              From factory-integrated remote starts and precision-aimed LED lighting to full audio
              and wiring builds, every job is backed by years of hands-on 12-volt experience and an
              obsession with OEM+ fit and finish.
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
              src={photos.bayHeadlightAlignment}
              alt="LED headlight beam alignment with blue tape cutoff marks inside the Kachemak Auto Specialties shop bay in Homer, AK"
              sizes="(min-width: 1024px) 45vw, 100vw"
              pictureClassName="block h-full min-h-[320px] w-full"
              className="h-full min-h-[320px] w-full object-cover object-[50%_54%]"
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
        <div className="mt-16">
          <p className="label-mono">Shop details</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-sm border border-border border-l-2 border-l-primary/70 bg-[#111519] p-5">
              <p className="font-heading text-2xl uppercase tracking-wide">One bay</p>
              <p className="mt-2 text-sm text-muted-foreground">
                By appointment at {shop.street}, {shop.city}.
              </p>
            </div>
            <div className="rounded-sm border border-border border-l-2 border-l-primary/70 bg-[#111519] p-5">
              <p className="font-heading text-2xl uppercase tracking-wide">Wiring standard</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Soldered, heat-shrunk and loomed. Relays, fuses and weather-sealed connections on
                every circuit that leaves the cab.
              </p>
            </div>
            <div className="rounded-sm border border-border border-l-2 border-l-primary/70 bg-[#111519] p-5">
              <p className="font-heading text-2xl uppercase tracking-wide">Kenai Peninsula</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Built for Homer winters, coastal salt, and the dark months when a clean beam matters.
              </p>
            </div>
            <div className="rounded-sm border border-border border-l-2 border-l-primary/70 bg-[#111519] p-5">
              <p
                className="inline-flex items-center gap-2 border bg-primary/10 px-3 py-1 font-heading text-sm font-semibold uppercase tracking-[0.16em] text-primary shadow-[0_0_16px_rgba(0,242,255,0.28)]"
                style={{
                  borderColor: "#00F2FF",
                  clipPath:
                    "polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)",
                }}
              >
                <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0" />
                Authorized Dealer
              </p>
              <p className="mt-3 font-heading text-2xl uppercase tracking-wide">
                Firstech & Arctic Start
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Genuine factory-backed remote start systems and DroneMobile hardware, ordered
                directly and programmed specifically for your vehicle.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="font-heading text-4xl uppercase leading-none tracking-tight sm:text-5xl">
            Lifetime Workmanship Warranty
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <div className="rounded-sm border border-border border-l-2 border-l-primary/70 bg-[#111519] p-5">
              <h3 className="font-heading text-2xl uppercase tracking-wide text-primary">
                Installation & Wiring Labor
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Every install done at Kachemak Auto Specialties is backed by a lifetime workmanship
                warranty on our wiring, connections, and mounting for as long as you own the vehicle
                (non-transferable, original owner and vehicle). If an issue ever traces back to our
                installation, bring it back and we'll make it right at no charge.
              </p>
            </div>
            <div className="rounded-sm border border-border border-l-2 border-l-primary/70 bg-[#111519] p-5">
              <h3 className="font-heading text-2xl uppercase tracking-wide text-primary">
                Parts Coverage
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                All parts purchased through Kachemak Auto Specialties carry their full manufacturer
                warranty—including Arctic Start's lifetime control-module and 1-year remote warranty,
                which applies only to systems purchased and installed by an Authorized Firstech
                Dealer—and we handle warranty claims directly for the gear we sell. Customer-supplied
                parts do not carry a parts warranty; if a customer-supplied part fails, diagnostic
                and replacement labor is billed at standard shop rates.
              </p>
            </div>
            <div className="rounded-sm border border-border border-l-2 border-l-primary/70 bg-[#111519] p-5">
              <h3 className="font-heading text-2xl uppercase tracking-wide text-primary">
                What's Not Covered
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                This warranty does not cover normal wear and tear, physical or collision damage,
                off-road impact or water intrusion beyond a component's rating, or any system
                modified or worked on by someone else after installation. Black lanolin undercoating
                is a preventative rust-protection service with recommended annual touch-ups rather
                than a rust-through guarantee.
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
