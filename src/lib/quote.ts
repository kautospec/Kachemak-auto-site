import { quoteCategoryById, type QuoteCategoryId } from "../data/quoteCategories";
import { shop } from "../data/site";

export const preferredContactOptions = ["Text", "Call", "Email"] as const;
export type PreferredContact = (typeof preferredContactOptions)[number];

export const preferredTimeframeOptions = [
  "ASAP",
  "Within 2 weeks",
  "This month",
  "Just getting a price",
] as const;

export const heardAboutOptions = [
  "Facebook / Homer Communications",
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
  trimLevel: string;
  notes: string;
  transmission: string;
  startType: string;
  preferredControl: string;
  droneMobile: string;
  lightingType: string;
  audioUpgrade: string;
  vehicleClass: string;
  applicationType: string;
  accessoryType: string;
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
  trimLevel: "",
  notes: "",
  transmission: "",
  startType: "",
  preferredControl: "Not sure yet / Recommend for me",
  droneMobile: "",
  lightingType: "",
  audioUpgrade: "",
  vehicleClass: "",
  applicationType: "",
  accessoryType: "",
};

export function categoryUsesTrim(category: QuoteCategoryId): boolean {
  return category === "lighting" || category === "car-audio" || category === "truck-accessories";
}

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

export function categoryDetailRows(
  category: QuoteCategoryId,
  draft: QuoteDraft,
): { label: string; value: string }[] {
  if (category === "remote-start") {
    return [
      { label: "Transmission", value: draft.transmission },
      { label: "Key Type", value: draft.startType },
      {
        label: "Preferred Remote",
        value: draft.preferredControl || "Not sure yet / Recommend for me",
      },
      {
        label: "DroneMobile",
        value: draft.droneMobile || "Not specified",
      },
    ];
  }
  if (category === "lighting") {
    return [{ label: "Lighting Type", value: draft.lightingType }];
  }
  if (category === "car-audio") {
    return [{ label: "Audio Upgrade", value: draft.audioUpgrade }];
  }
  if (category === "rust-prevention") {
    return [
      { label: "Vehicle Class", value: draft.vehicleClass },
      { label: "Application Type", value: draft.applicationType },
    ];
  }
  return [{ label: "Accessory Type", value: draft.accessoryType }];
}

export function formatQuoteSummary(category: QuoteCategoryId, draft: QuoteDraft): string {
  const lines = [
    `Quote request for ${shop.name}`,
    "",
    `Category: ${quoteCategoryById(category).label}`,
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
    ...(categoryUsesTrim(category) && draft.trimLevel
      ? [`Trim Level: ${draft.trimLevel}`]
      : []),
    `Vehicle: ${vehicleLabel(draft)}`,
    ...categoryDetailRows(category, draft).map((row) => `${row.label}: ${row.value}`),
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

export function quoteMailtoHref(category: QuoteCategoryId, draft: QuoteDraft): string {
  const subject = `Quote request — ${quoteCategoryById(category).label} — ${vehicleLabel(draft) || fullName(draft)}`;
  const body = formatQuoteSummary(category, draft);
  return `mailto:${shop.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}
