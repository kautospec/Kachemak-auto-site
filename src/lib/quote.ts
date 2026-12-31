import {
  factoryAudioEmailLabel,
  factoryAudioOptionsForQuote,
} from "../data/factoryAudio";
import { shop } from "../data/site";
import type { QuoteServiceOption } from "../data/quoteCategories";

export const preferredContactOptions = ["Text", "Call", "Email"] as const;
export type PreferredContact = (typeof preferredContactOptions)[number];

export const preferredTimeframeOptions = [
  "ASAP",
  "Within 2 weeks",
  "This month",
  "Just getting a price",
] as const;

export const heardAboutOptions = [
  "Facebook",
  "Homer Communications",
  "Instagram",
  "Snapchat",
  "Google",
  "Word of mouth",
  "Drove by the shop",
  "Other",
] as const;

export const QUOTE_REPLY_PROMISE =
  "We'll get back to you with a parts + labor quote within 1 business day.";

export type QuoteDraft = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  preferredContact: PreferredContact;
  preferredTimeframe: string;
  heardAbout: string;
  heardAboutOther: string;
  year: string;
  make: string;
  makeOther: string;
  model: string;
  modelOther: string;
  trim: string;
  notes: string;
  transmission: string;
  pushToStart: string;
  hybrid: string;
  factoryAudio: string;
  lightingDetails: string;
  carAudioDetails: string;
  truckAccessoriesDetails: string;
  dashCamDetails: string;
  starlightDetails: string;
  otherDetails: string;
};

export const emptyQuoteDraft: QuoteDraft = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  preferredContact: "Text",
  preferredTimeframe: "",
  heardAbout: "",
  heardAboutOther: "",
  year: "",
  make: "",
  makeOther: "",
  model: "",
  modelOther: "",
  trim: "",
  notes: "",
  transmission: "",
  pushToStart: "",
  hybrid: "",
  factoryAudio: "",
  lightingDetails: "",
  carAudioDetails: "",
  truckAccessoriesDetails: "",
  dashCamDetails: "",
  starlightDetails: "",
  otherDetails: "",
};

export const serviceDetailFields = [
  {
    service: "Lighting",
    key: "lightingDetails",
    legend: "Lighting Details",
    placeholder: "e.g. LED headlights, fog lights, light bar, ditch lights, rock lights",
  },
  {
    service: "Car Audio",
    key: "carAudioDetails",
    legend: "Car Audio Details",
    placeholder: "e.g. CarPlay head unit, door speakers, sub & amp, SoundShield, steering wheel controls",
  },
  {
    service: "Truck Accessories",
    key: "truckAccessoriesDetails",
    legend: "Truck Accessories Details",
    placeholder:
      "e.g. tonneau cover, running boards, hitch, toolbox, bed rack, rear helper air bags, cat-back exhaust",
  },
  {
    service: "Dash Cams / Rear Cams",
    key: "dashCamDetails",
    legend: "Dash Cams / Rear Cams Details",
    placeholder: "e.g. front only, front & rear hardwired, backup camera upgrade",
  },
  {
    service: "Starlight Headliner",
    key: "starlightDetails",
    legend: "Starlight Headliner Details",
    placeholder: "e.g. cab size, sunroof or solid roof, star count / shooting stars",
  },
  {
    service: "Other / Not sure yet",
    key: "otherDetails",
    legend: "Other Details",
    placeholder: "Tell us what you have in mind for your vehicle",
  },
] as const;

export function fullName(draft: QuoteDraft): string {
  return `${draft.firstName} ${draft.lastName}`.trim();
}

export function vehicleLabel(draft: QuoteDraft): string {
  const make = draft.make === "Other" ? draft.makeOther.trim() : draft.make;
  const model =
    draft.make === "Other"
      ? ""
      : draft.model === "Other"
        ? draft.modelOther.trim()
        : draft.model;
  return [draft.year, make, model].filter(Boolean).join(" ");
}

export function servicesLabel(services: readonly string[]): string {
  return services.join(", ");
}

export function remoteStartDetailRows(
  services: readonly string[],
  draft: QuoteDraft,
): { label: string; value: string }[] {
  if (!services.includes("Remote Start")) return [];
  return [
    { label: "Push-to-start button?", value: draft.pushToStart || "Not specified" },
    { label: "Hybrid", value: draft.hybrid || "Not specified" },
    { label: "Transmission", value: draft.transmission || "Not specified" },
  ];
}

export function factoryAudioDetailRows(
  services: readonly string[],
  draft: QuoteDraft,
): { label: string; value: string }[] {
  if (!services.includes("Car Audio")) return [];
  if (!factoryAudioOptionsForQuote(draft)) return [];
  return [{ label: factoryAudioEmailLabel, value: draft.factoryAudio || "Not specified" }];
}

export function serviceDetailRows(
  services: readonly string[],
  draft: QuoteDraft,
): { label: string; value: string }[] {
  return serviceDetailFields
    .filter((field) => services.includes(field.service) && draft[field.key].trim())
    .map((field) => ({ label: field.legend, value: draft[field.key].trim() }));
}

export function formatQuoteSummary(services: readonly QuoteServiceOption[], draft: QuoteDraft): string {
  const lines = [
    `Quote request for ${shop.name}`,
    "",
    `Services: ${servicesLabel(services) || "Not specified"}`,
    `First Name: ${draft.firstName}`,
    `Last Name: ${draft.lastName}`,
    `Phone: ${draft.phone}`,
    `Email: ${draft.email || "Not provided"}`,
    `Preferred Contact: ${draft.preferredContact}`,
    `Preferred Timeframe: ${draft.preferredTimeframe || "Not specified"}`,
    `How They Heard About Us: ${heardAboutLabel(draft)}`,
    `Year: ${draft.year}`,
    `Make: ${draft.make === "Other" ? "Other" : draft.make}`,
    draft.make === "Other"
      ? `Make / Model: ${draft.makeOther}`
      : `Model: ${draft.model === "Other" ? draft.modelOther : draft.model}`,
    ...(draft.trim.trim() ? [`Trim: ${draft.trim.trim()}`] : []),
    `Vehicle: ${vehicleLabel(draft)}`,
    ...remoteStartDetailRows(services, draft).map((row) => `${row.label}: ${row.value}`),
    ...factoryAudioDetailRows(services, draft).map((row) => `${row.label}: ${row.value}`),
    ...serviceDetailRows(services, draft).map((row) => `${row.label}: ${row.value}`),
    "",
    "Notes:",
    draft.notes || "None",
  ];
  return lines.join("\n");
}

export function heardAboutLabel(draft: Pick<QuoteDraft, "heardAbout" | "heardAboutOther">): string {
  if (!draft.heardAbout) return "Not specified";
  if (draft.heardAbout === "Other") {
    return draft.heardAboutOther.trim() ? `Other — ${draft.heardAboutOther.trim()}` : "Other";
  }
  return draft.heardAbout;
}

export function quoteMailtoHref(services: readonly QuoteServiceOption[], draft: QuoteDraft): string {
  const subject = `Quote request — ${servicesLabel(services) || "Quote"} — ${vehicleLabel(draft) || fullName(draft)}`;
  const body = formatQuoteSummary(services, draft);
  return `mailto:${shop.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}
