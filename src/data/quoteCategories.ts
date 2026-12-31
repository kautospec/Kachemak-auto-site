export const quoteCategories = [
  {
    id: "remote-start",
    label: "Remote Start",
    shortLabel: "Remote Start",
    blurb: "Arctic Start remotes, bypass modules, DroneMobile, and OEM-grade installation and wiring.",
  },
  {
    id: "lighting",
    label: "Lighting",
    shortLabel: "Lighting",
    blurb: "LED headlight bulbs, aftermarket headlight housings, aftermarket taillights, fog lights, bars, pods, and interior lighting.",
  },
  {
    id: "car-audio",
    label: "Car Audio",
    shortLabel: "Car Audio",
    blurb: "Head units, speakers, subs, amplifiers, and camera integration.",
  },
  {
    id: "rust-prevention",
    label: "Rust Prevention & Undercoating",
    shortLabel: "Rust Prevention",
    blurb: "Undercoating and seasonal protection for salt, slush, and wet roads.",
  },
  {
    id: "truck-accessories",
    label: "Truck Accessories",
    shortLabel: "Accessories",
    blurb: "Tonneau covers, camper shells, winches, bumpers, racks, towing upgrades, all-weather floor mats, and more.",
  },
] as const;

export type QuoteCategoryId = (typeof quoteCategories)[number]["id"];

export const transmissionOptions = ["Automatic", "Manual"] as const;
export const startTypeOptions = ["Key Start", "Push-to-Start"] as const;
export const preferredRemoteOptions = [
  "Not sure yet / Recommend for me",
  "1-Way Remote",
  "2-Way Remote",
  "2-Way LCD Remote",
] as const;
export const droneMobileOptions = ["Yes", "No"] as const;
export const lightingTypeOptions = [
  "LED headlight bulbs",
  "Aftermarket headlight housings",
  "Aftermarket taillights",
  "Fog lights",
  "Light bars",
  "Pods",
  "Interior lighting",
] as const;
export const audioUpgradeOptions = [
  "Stereo / Head Unit (CarPlay / Android Auto)",
  "Door Speakers",
  "Subwoofer & Amplifier",
  "Full Audio System",
  "Backup Camera / Dash Integration",
  "Other",
] as const;
export const vehicleClassOptions = [
  "Car / Crossover",
  "Midsize Truck / SUV",
  "Full-Size Truck / Van",
  "Other",
] as const;
export const applicationTypeOptions = [
  "First-Time Undercoating",
  "Annual Touch-Up",
  "Not sure",
] as const;
export const accessoryTypeGroups = [
  {
    label: "Bed & Cargo",
    options: [
      "Tonneau Covers (hard tri-fold, retractable, roll-up)",
      "Camper Shells & Truck Caps",
      "Bed Mats, Liners & Tailgate Protection",
      "Bed Storage, Drawers & Toolboxes",
      "Headache Racks, Ladder & Overland Bed Racks",
    ],
  },
  {
    label: "Front-End, Recovery & Exterior Protection",
    options: [
      "Winches & Hidden / Bumper Winch Mounts",
      "Heavy-Duty Bumpers & Grille / Brush Guards",
      "Running Boards, Nerf Bars & Power Steps",
      "Heavy-Duty Mud Flaps & Fender Flares",
      "Hood Protectors, Bug Deflectors & Window Rain Guards",
    ],
  },
  {
    label: "Towing & Load Support",
    options: [
      "Rear Helper Air Bags & Load Support",
      "Towing & Hitch Accessories (brake controllers, hitches, tow mirrors)",
    ],
  },
  {
    label: "Interior Protection",
    options: ["All-Weather Floor Mats & Liners", "Heavy-Duty Fitted Seat Covers"],
  },
  {
    label: "Performance & Exhaust",
    options: ["Cat-Back Exhausts"],
  },
  {
    label: "Catch-All",
    options: ["Other / Not Listed"],
  },
] as const;

export const quoteServiceOptions = [
  "Remote Start",
  "Lighting",
  "Car Audio",
  "Rust Prevention & Undercoating",
  "Truck Accessories",
  "Dash Cams / Rear Cams",
  "Starlight Headliner",
  "Other / Not sure yet",
] as const;

export type QuoteServiceOption = (typeof quoteServiceOptions)[number];

export const pushToStartOptions = ["Yes", "No"] as const;
export const hybridOptions = ["Yes", "No", "Not sure"] as const;

const serviceToCategory: Record<string, QuoteCategoryId> = {
  "remote-starts": "remote-start",
  "aftermarket-lighting": "lighting",
  "led-headlight-conversions": "lighting",
  "car-audio": "car-audio",
  "truck-accessories": "truck-accessories",
  "rust-prevention": "rust-prevention",
};

const categoryToService: Record<QuoteCategoryId, QuoteServiceOption> = {
  "remote-start": "Remote Start",
  lighting: "Lighting",
  "car-audio": "Car Audio",
  "rust-prevention": "Rust Prevention & Undercoating",
  "truck-accessories": "Truck Accessories",
};

const serviceSlugToOption: Record<string, QuoteServiceOption> = {
  "remote-starts": "Remote Start",
  "remote-start": "Remote Start",
  "aftermarket-lighting": "Lighting",
  "led-headlight-conversions": "Lighting",
  lighting: "Lighting",
  "car-audio": "Car Audio",
  "truck-accessories": "Truck Accessories",
  "rust-prevention": "Rust Prevention & Undercoating",
  "dash-cams": "Dash Cams / Rear Cams",
  "rear-cams": "Dash Cams / Rear Cams",
  "starlight-headliner": "Starlight Headliner",
  other: "Other / Not sure yet",
};

export function isQuoteCategoryId(value: string | null): value is QuoteCategoryId {
  return quoteCategories.some((category) => category.id === value);
}

export function categoryFromSearch(category: string | null, service: string | null): QuoteCategoryId {
  if (isQuoteCategoryId(category)) return category;
  if (service && serviceToCategory[service]) return serviceToCategory[service];
  return "remote-start";
}

export function quoteCategoryForService(slug: string): QuoteCategoryId | undefined {
  return serviceToCategory[slug];
}

export function quoteCategoryById(id: QuoteCategoryId) {
  return quoteCategories.find((category) => category.id === id) ?? quoteCategories[0];
}

export function isQuoteServiceOption(value: string): value is QuoteServiceOption {
  return (quoteServiceOptions as readonly string[]).includes(value);
}

export function servicesFromSearch(
  service: string | null,
  category: string | null,
): QuoteServiceOption[] {
  const selected = new Set<QuoteServiceOption>();
  if (service && serviceSlugToOption[service]) {
    selected.add(serviceSlugToOption[service]);
  }
  if (isQuoteCategoryId(category)) {
    selected.add(categoryToService[category]);
  }
  return quoteServiceOptions.filter((option) => selected.has(option));
}
