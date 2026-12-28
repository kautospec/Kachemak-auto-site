import { shop } from "./data/site";

export const SITE_ORIGIN = "https://kachemakautospecialties.com";
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/f150-snow-led.jpg`;

export type SeoRoute = {
  path: "/" | "/services" | "/gallery" | "/about" | "/contact" | "/book";
  title: string;
  description: string;
  image: string;
};

export const seoRoutes: SeoRoute[] = [
  {
    path: "/",
    title: "Kachemak Auto Specialties | Remote Starts, LED Lighting & Audio in Homer, AK",
    description:
      "Homer, Alaska specialty shop for remote starts, LED headlight conversions, aftermarket lighting, car audio, truck accessories and rust prevention. Clean installs built for the Kenai Peninsula.",
    image: `${SITE_ORIGIN}/images/f150-snow-led.jpg`,
  },
  {
    path: "/services",
    title: "Services | Arctic Start, LED Lighting, Audio, Accessories & Undercoating | Kachemak Auto Specialties",
    description:
      "Arctic Start remote starts and DroneMobile, LED headlight conversions, aftermarket lighting, car audio, rust prevention and undercoating, and truck accessories installed in Homer, Alaska.",
    image: `${SITE_ORIGIN}/images/arctic-start-lineup.png`,
  },
  {
    path: "/gallery",
    title: "Gallery | Recent 12-Volt Installs in Homer, AK | Kachemak Auto Specialties",
    description:
      "See recent lighting, remote start, audio and accessory work from the Kachemak Auto Specialties bay in Homer, Alaska.",
    image: `${SITE_ORIGIN}/images/f150-beam-comparison.jpg`,
  },
  {
    path: "/about",
    title: "About the Shop | Kachemak Auto Specialties in Homer, AK",
    description:
      "Meet Kyler Mahoney, owner of Kachemak Auto Specialties in Homer, Alaska. OEM+ installs with tucked, weather-sealed wiring built for Kenai Peninsula winters.",
    image: `${SITE_ORIGIN}/images/f150-beam-comparison.jpg`,
  },
  {
    path: "/contact",
    title: "Contact & Hours | Kachemak Auto Specialties in Homer, AK",
    description:
      "Call (907) 630-1486 or visit 41551 Wandering St Unit 4 in Homer, AK. Monday–Friday 9:00 AM–6:00 PM. Request a quote for remote starts, lighting, audio, accessories or undercoating.",
    image: `${SITE_ORIGIN}/images/f150-snow-led.jpg`,
  },
  {
    path: "/book",
    title: "Request a Quote | Kachemak Auto Specialties in Homer, AK",
    description:
      "Request a quote for Arctic Start remote starts, lighting, car audio, rust prevention or truck accessories. The shop emails you back from Homer, Alaska.",
    image: `${SITE_ORIGIN}/images/arctic-start-lineup.png`,
  },
];

export const autoRepairJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: shop.name,
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/icon-512.png`,
  image: `${SITE_ORIGIN}/images/f150-snow-led.jpg`,
  telephone: "+1-907-630-1486",
  email: shop.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: shop.street,
    addressLocality: "Homer",
    addressRegion: "AK",
    postalCode: "99603",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 59.67195,
    longitude: -151.44399,
  },
  areaServed: [
    { "@type": "City", name: "Homer, AK" },
    { "@type": "City", name: "Anchor Point, AK" },
    { "@type": "Place", name: "East End Road" },
    { "@type": "AdministrativeArea", name: "Kenai Peninsula, AK" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "12-volt services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Arctic Start remote starts & DroneMobile",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "LED headlight conversions & aftermarket lighting",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Car audio",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Rust prevention & undercoating",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Truck accessories",
        },
      },
    ],
  },
} as const;

export function seoForPath(pathname: string): SeoRoute {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return seoRoutes.find((route) => route.path === normalized) ?? seoRoutes[0];
}

export function canonicalUrl(path: string): string {
  return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

export function renderSeoHead(route: SeoRoute): string {
  const url = canonicalUrl(route.path);
  const jsonLd = JSON.stringify(autoRepairJsonLd);
  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(shop.name)}" />`,
    `<meta property="og:image" content="${route.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${route.image}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}

export function applySeo(pathname: string) {
  const route = seoForPath(pathname);
  const url = canonicalUrl(route.path);
  document.title = route.title;
  setMeta("name", "description", route.description);
  setLink("canonical", url);
  setMeta("property", "og:title", route.title);
  setMeta("property", "og:description", route.description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", shop.name);
  setMeta("property", "og:image", route.image);
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", route.title);
  setMeta("name", "twitter:description", route.description);
  setMeta("name", "twitter:image", route.image);
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let node = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attr, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let node = document.head.querySelector(`link[rel="${rel}"]`);
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", rel);
    document.head.appendChild(node);
  }
  node.setAttribute("href", href);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
