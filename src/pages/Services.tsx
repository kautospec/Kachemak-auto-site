import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { PageHero } from "../components/SectionHeading";
import { ServiceIcon } from "../components/Icons";
import { photos, services, shop } from "../data/site";

const ledHighlights = [
  {
    src: photos.beamComparison,
    alt: "Side-by-side garage door beam comparison on a 2018 Ford F-150: Lucas Lighting LED on the left, factory halogen on the right",
    caption: "Lucas LED vs factory halogen",
  },
  {
    src: photos.snowLed,
    alt: "2018 Ford F-150 in falling snow at night with crisp white LED headlights",
    caption: "Night snowfall check",
  },
  {
    src: photos.bulbHousing,
    alt: "Lucas Lighting LED bulb cleanly seated inside the factory Ford headlight housing",
    caption: "Bulb seated in the housing",
  },
  {
    src: photos.bulbWorkbench,
    alt: "Lucas Lighting gold-anodized LED bulb and braided driver on a dark workbench",
    caption: "Bulb and braided driver",
  },
];

const aftermarketHighlights = [
  {
    src: photos.morimotoPod,
    alt: "Yellow tube-mounted Morimoto 4Banger combo-beam LED pod light",
    caption: "Tube-mounted combo-beam pod",
    imageClassName: "aspect-[4/3] w-full object-cover",
    featured: true,
  },
  {
    src: photos.renegadeLightBar,
    alt: "Yellow Jeep in a shop bay with a lit LED light bar in the lower bumper and headlights on",
    caption: "Light bar in the lower bumper",
    imageClassName: "aspect-[4/3] w-full object-cover object-[center_62%]",
  },
  {
    src: photos.f150SnowNight,
    alt: "Black pickup at night in falling snow with bright white LED headlights",
    caption: "LED headlights in falling snow",
    imageClassName: "aspect-[4/3] w-full object-cover object-[62%_center]",
  },
];

export function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8 lg:pt-24">
      <PageHero
        title="Six specialties,"
        accent="one bay"
        body="Everything below is installed in-house in Homer. If you do not see what you need, ask: dash cams, block heaters, dual batteries and trailer wiring all happen here too."
      />

      <div className="mt-16 divide-y divide-border border-y border-border">
        {services.map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            className="grid scroll-mt-24 gap-8 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.28em] text-primary">
                  {service.number}
                </span>
                <ServiceIcon name={service.icon} />
              </div>
              <h2 className="mt-4 font-heading text-4xl uppercase leading-none tracking-tight">
                {service.title}
              </h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {service.tagline}
              </p>
              <p className="mt-5 text-muted-foreground">{service.detail}</p>
              {service.slug === "remote-starts" ? (
                <figure className="mt-8 overflow-hidden rounded-sm border border-border">
                  <ResponsiveImage
                    src={photos.silveradoRemoteStartInstall}
                    alt="Kyler Mahoney installing an Arctic Start remote start in a Chevy Silverado at Kachemak Auto Specialties in Homer, AK"
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    pictureClassName="block w-full"
                    className="aspect-[3/4] w-full object-cover object-center"
                  />
                </figure>
              ) : null}
              {(service.slug === "aftermarket-lighting" ||
                service.slug === "led-headlight-conversions" ||
                service.slug === "car-audio" ||
                service.slug === "rust-prevention") &&
              service.tileImage ? (
                <figure className="mt-8 overflow-hidden rounded-sm border border-border">
                  <ResponsiveImage
                    src={service.tileImage}
                    alt={service.tileImageAlt ?? service.title}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    pictureClassName="block w-full"
                    className="aspect-[4/3] h-auto w-full object-contain"
                  />
                </figure>
              ) : null}
              {service.slug === "aftermarket-lighting" ? (
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {aftermarketHighlights.map((photo) => (
                    <figure
                      key={photo.caption}
                      className={`overflow-hidden rounded-sm border border-border${
                        photo.featured ? " col-span-2" : ""
                      }`}
                    >
                      <ResponsiveImage
                        src={photo.src}
                        alt={photo.alt}
                        sizes={
                          photo.featured
                            ? "(min-width: 1024px) 45vw, 100vw"
                            : "(min-width: 1024px) 25vw, 50vw"
                        }
                        pictureClassName="block w-full"
                        className={photo.imageClassName}
                      />
                      <figcaption className="border-t border-border bg-card px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
              {service.slug === "led-headlight-conversions" ? (
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {ledHighlights.map((photo) => (
                    <figure
                      key={photo.caption}
                      className="overflow-hidden rounded-sm border border-border"
                    >
                      <ResponsiveImage
                        src={photo.src}
                        alt={photo.alt}
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        pictureClassName="block w-full"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <figcaption className="border-t border-border bg-card px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="rounded-sm border border-border bg-card/60 p-6">
              <p className="label-mono">Included</p>
              <ul className="mt-4 space-y-3">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to={`/book?service=${service.slug}`}
                className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-sm border border-border font-mono text-[11px] uppercase tracking-[0.18em] hover:border-primary hover:text-primary"
              >
                Get a quote on {service.title.toLowerCase()}
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 flex flex-col gap-4 rounded-sm border border-primary/25 bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-3xl uppercase tracking-tight">Not sure what you need?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Call the shop and describe it. We will tell you what fits and what it takes.
          </p>
        </div>
        <a
          href={shop.phoneHref}
          className="inline-flex h-10 items-center justify-center rounded-sm bg-primary px-8 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary/90"
        >
          {shop.phone}
        </a>
      </div>
    </div>
  );
}
