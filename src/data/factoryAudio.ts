/**
 * Factory premium audio mapping for the /book Car Audio follow-up.
 *
 * Edit this file to change which vehicles see
 * "Does it have the factory premium sound system?" and which choices they get.
 *
 * Rules:
 * - Makes and models are matched case-insensitively.
 * - If `models` is omitted, every model of that make matches.
 * - If `models` is set, only those models match.
 * - Keep "Base / standard stereo" and "Not sure" as the last two options.
 * - Any make that is not listed here does not show the question.
 */

export const factoryAudioQuestion = "Does it have the factory premium sound system?";
export const factoryAudioEmailLabel = "Factory audio";

const BASE_AUDIO_OPTIONS = ["Base / standard stereo", "Not sure"] as const;

export type FactoryAudioVehicle = {
  make: string;
  makeOther: string;
  model: string;
  modelOther: string;
};

export type FactoryAudioRule = {
  /** Makes that share this option list. Matching is case-insensitive. */
  makes: readonly string[];
  /**
   * Models that should see the question. Omit to match every model of the make.
   * Include common aliases (F150, F-150) so free-text "Other" entries still match.
   */
  models?: readonly string[];
  /** Models that look similar but should not see the question, e.g. Bronco Sport. */
  excludeModels?: readonly string[];
  options: readonly string[];
};

export const factoryAudioRules: readonly FactoryAudioRule[] = [
  {
    makes: ["Ford"],
    models: [
      "F-150",
      "F150",
      "F-250",
      "F250",
      "F-350",
      "F350",
      "Super Duty",
      "Bronco",
      "Explorer",
      "Expedition",
      "Ranger",
      "Maverick",
      "Escape",
      "Mustang",
      "Edge",
    ],
    excludeModels: ["Bronco Sport"],
    options: ["Bang & Olufsen (B&O)", "Sony (older models)", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Lincoln"],
    options: ["Revel", "THX (older models)", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Jeep"],
    models: ["Wrangler", "Gladiator"],
    options: ["Alpine premium (with subwoofer)", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Jeep"],
    models: ["Grand Cherokee", "Cherokee", "Compass"],
    options: ["Alpine", "Harman Kardon", "McIntosh", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Ram"],
    models: ["1500", "2500", "3500", "Ram 1500", "Ram 2500", "Ram 3500"],
    options: ["Alpine", "Harman Kardon", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Dodge"],
    models: ["Durango", "Challenger", "Charger"],
    options: ["Alpine", "Harman Kardon", "Beats (older models)", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Chrysler"],
    options: ["Alpine", "Harman Kardon", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Toyota"],
    models: [
      "Tacoma",
      "Tundra",
      "4Runner",
      "4 Runner",
      "Sequoia",
      "Highlander",
      "RAV4",
      "RAV 4",
      "Camry",
      "Land Cruiser",
    ],
    excludeModels: ["Grand Highlander"],
    options: ["JBL", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Lexus"],
    options: ["Mark Levinson", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Chevrolet", "Chevy", "GMC"],
    options: ["Bose", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Cadillac"],
    options: ["Bose", "AKG", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Subaru"],
    options: ["Harman Kardon", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Nissan"],
    options: ["Bose", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Honda"],
    options: ["Premium audio (Bose/branded)", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Hyundai", "Kia"],
    options: ["Bose", "Harman Kardon", "Infinity", ...BASE_AUDIO_OPTIONS],
  },
  {
    makes: ["Mazda"],
    options: ["Bose", ...BASE_AUDIO_OPTIONS],
  },
];

export function factoryAudioOptionsForQuote(
  vehicle: FactoryAudioVehicle,
): readonly string[] | null {
  const make = resolvedMake(vehicle);
  const model = resolvedModel(vehicle);
  const haystack = vehicleHaystack(vehicle);

  for (const rule of factoryAudioRules) {
    if (!ruleMatchesMake(rule, make, haystack, vehicle.make === "Other")) continue;
    if (
      rule.excludeModels &&
      ruleMatchesModel(rule.excludeModels, model, haystack, usesFreeTextModel(vehicle))
    ) {
      continue;
    }
    if (!rule.models) return rule.options;
    if (ruleMatchesModel(rule.models, model, haystack, usesFreeTextModel(vehicle))) {
      return rule.options;
    }
  }

  return null;
}

function resolvedMake(vehicle: FactoryAudioVehicle): string {
  return vehicle.make === "Other" ? vehicle.makeOther.trim() : vehicle.make.trim();
}

function resolvedModel(vehicle: FactoryAudioVehicle): string {
  if (vehicle.make === "Other") return vehicle.makeOther.trim();
  if (vehicle.model === "Other") return vehicle.modelOther.trim();
  return vehicle.model.trim();
}

function usesFreeTextModel(vehicle: FactoryAudioVehicle): boolean {
  return vehicle.make === "Other" || vehicle.model === "Other";
}

function vehicleHaystack(vehicle: FactoryAudioVehicle): string {
  return [vehicle.make, vehicle.makeOther, vehicle.model, vehicle.modelOther]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");
}

function ruleMatchesMake(
  rule: FactoryAudioRule,
  make: string,
  haystack: string,
  freeTextMake: boolean,
): boolean {
  return rule.makes.some((candidate) =>
    freeTextMake ? containsPhrase(haystack, candidate) : equalsNormalized(make, candidate),
  );
}

function ruleMatchesModel(
  models: readonly string[],
  model: string,
  haystack: string,
  freeTextModel: boolean,
): boolean {
  const aliases = [...models].sort((left, right) => normalize(right).length - normalize(left).length);
  return aliases.some((alias) =>
    freeTextModel ? containsPhrase(haystack, alias) || containsPhrase(model, alias) : modelMatches(model, alias),
  );
}

function modelMatches(model: string, alias: string): boolean {
  return equalsNormalized(model, alias);
}

function containsPhrase(value: string, phrase: string): boolean {
  const haystack = ` ${normalize(value)} `;
  const needle = ` ${normalize(phrase)} `;
  return needle.trim().length > 0 && haystack.includes(needle);
}

function equalsNormalized(left: string, right: string): boolean {
  return normalize(left) === normalize(right);
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
