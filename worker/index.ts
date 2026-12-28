const SHOP_EMAIL = "kautospec@gmail.com";
const FROM_EMAIL = "quotes@kachemakautospecialties.com";
const FROM_NAME = "Kachemak Auto Specialties Website";
const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 1_500_000;

const CATEGORY_LABELS = {
  "remote-start": "Remote Start",
  lighting: "Lighting",
  "car-audio": "Car Audio",
  "rust-prevention": "Rust Prevention & Undercoating",
  "truck-accessories": "Truck Accessories",
} as const;

const PREFERRED_CONTACTS = ["Text", "Call", "Email"] as const;
const PREFERRED_TIMEFRAMES = ["ASAP", "Within 2 weeks", "This month", "Just getting a price"] as const;
const HEARD_ABOUT_OPTIONS = [
  "Facebook / Homer Communications",
  "Google",
  "Word of mouth",
  "Drove by the shop",
  "Other",
] as const;

type QuoteCategoryId = keyof typeof CATEGORY_LABELS;
type PreferredContact = (typeof PREFERRED_CONTACTS)[number];

type QuotePhoto = {
  filename: string;
  type: string;
  data: string;
};

type QuotePayload = {
  category: QuoteCategoryId;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  preferredContact: PreferredContact | "";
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
  honeypot: string;
  photos: QuotePhoto[];
};

type DetailRow = { label: string; value: string };

interface Env {
  ASSETS: Fetcher;
  EMAIL: SendEmail;
}

const FIELD_LIMITS: Record<Exclude<keyof QuotePayload, "photos">, number> = {
  category: 40,
  firstName: 80,
  lastName: 80,
  phone: 40,
  email: 254,
  preferredContact: 20,
  preferredTimeframe: 40,
  heardAbout: 80,
  heardAboutOther: 200,
  year: 8,
  make: 80,
  makeOther: 120,
  model: 80,
  modelOther: 120,
  trimLevel: 80,
  notes: 5000,
  transmission: 40,
  startType: 40,
  preferredControl: 80,
  droneMobile: 20,
  lightingType: 80,
  audioUpgrade: 80,
  vehicleClass: 80,
  applicationType: 80,
  accessoryType: 160,
  honeypot: 200,
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    if (url.pathname === "/api/quote") {
      return handleQuote(request, env);
    }

    return json({ ok: false, error: "Not found." }, 404);
  },
} satisfies ExportedHandler<Env>;

async function handleQuote(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "POST" });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Request body must be JSON." }, 400);
  }

  if (!isRecord(body)) {
    return json({ ok: false, error: "Request body must be a JSON object." }, 400);
  }

  const payload = readPayload(body);

  if (payload.honeypot) {
    return json({ ok: true, messageId: "ok" });
  }

  const validationError = validatePayload(payload);
  if (validationError) {
    return json({ ok: false, error: validationError }, 400);
  }

  const attachments = decodePhotoAttachments(payload.photos);
  if ("error" in attachments) {
    return json({ ok: false, error: attachments.error }, 400);
  }

  const customerName = `${payload.firstName} ${payload.lastName}`.trim();
  const vehicle = vehicleLabel(payload);
  const service = CATEGORY_LABELS[payload.category];
  const subject = `New Quote Request: ${service} — ${vehicle || "Vehicle TBD"} (${customerName})`;
  const rows = quoteRows(payload);

  try {
    const result = await env.EMAIL.send({
      to: SHOP_EMAIL,
      from: { email: FROM_EMAIL, name: FROM_NAME },
      ...(payload.email ? { replyTo: { email: payload.email, name: customerName } } : {}),
      subject,
      text: formatTextEmail(payload, rows),
      html: formatHtmlEmail(payload, rows),
      ...(attachments.files.length ? { attachments: attachments.files } : {}),
    });

    return json({ ok: true, messageId: result.messageId });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to send the quote request.";
    console.error("Quote email failed:", message);
    return json({ ok: false, error: "Unable to send the quote request." }, 500);
  }
}

function readPayload(body: Record<string, unknown>): QuotePayload {
  return {
    category: asCategory(body.category),
    firstName: asString(body.firstName),
    lastName: asString(body.lastName),
    phone: asString(body.phone),
    email: asString(body.email),
    preferredContact: asPreferredContact(body.preferredContact),
    preferredTimeframe: asString(body.preferredTimeframe),
    heardAbout: asString(body.heardAbout),
    heardAboutOther: asString(body.heardAboutOther),
    year: asString(body.year),
    make: asString(body.make),
    makeOther: asString(body.makeOther),
    model: asString(body.model),
    modelOther: asString(body.modelOther),
    trimLevel: asString(body.trimLevel),
    notes: asString(body.notes),
    transmission: asString(body.transmission),
    startType: asString(body.startType),
    preferredControl: asString(body.preferredControl),
    droneMobile: asString(body.droneMobile),
    lightingType: asString(body.lightingType),
    audioUpgrade: asString(body.audioUpgrade),
    vehicleClass: asString(body.vehicleClass),
    applicationType: asString(body.applicationType),
    accessoryType: asString(body.accessoryType),
    honeypot: asString(body.honeypot),
    photos: asPhotos(body.photos),
  };
}

function validatePayload(payload: QuotePayload): string | null {
  if (!isQuoteCategoryId(payload.category)) {
    return "Select a service category.";
  }
  if (!payload.firstName || !payload.lastName || !payload.phone) {
    return "First name, last name, and phone number are required.";
  }
  if (!payload.preferredContact) {
    return "Choose how you would like us to reach you.";
  }
  if (payload.preferredContact === "Email" && !payload.email) {
    return "Add an email so we can reach you that way.";
  }
  if (payload.email && !isValidEmail(payload.email)) {
    return "Enter a valid email, or leave it blank.";
  }
  if (payload.preferredTimeframe && !isPreferredTimeframe(payload.preferredTimeframe)) {
    return "Choose a preferred timeframe from the list.";
  }
  if (payload.heardAbout && !isHeardAboutOption(payload.heardAbout)) {
    return "Choose how you heard about us from the list.";
  }
  if (payload.photos.length > MAX_PHOTOS) {
    return "You can attach up to 3 photos.";
  }

  for (const [key, limit] of Object.entries(FIELD_LIMITS) as [
    Exclude<keyof QuotePayload, "photos">,
    number,
  ][]) {
    if (payload[key].length > limit) {
      return "One or more fields are too long.";
    }
  }

  return null;
}

function quoteRows(payload: QuotePayload): DetailRow[] {
  const rows: DetailRow[] = [
    { label: "Category", value: CATEGORY_LABELS[payload.category] },
    { label: "First Name", value: payload.firstName },
    { label: "Last Name", value: payload.lastName },
    { label: "Phone", value: payload.phone },
    { label: "Email", value: payload.email || "Not provided" },
    { label: "Preferred Contact", value: payload.preferredContact },
    { label: "Preferred Timeframe", value: payload.preferredTimeframe || "Not specified" },
    { label: "How They Heard About Us", value: heardAboutLabel(payload) },
    { label: "Year", value: payload.year },
    { label: "Make", value: payload.make === "Other" ? "Other" : payload.make },
  ];

  if (payload.make === "Other") {
    rows.push({ label: "Make / Model", value: payload.makeOther });
  } else {
    rows.push({
      label: "Model",
      value: payload.model === "Other" ? payload.modelOther : payload.model,
    });
  }

  if (categoryUsesTrim(payload.category) && payload.trimLevel) {
    rows.push({ label: "Trim Level", value: payload.trimLevel });
  }

  rows.push({ label: "Vehicle", value: vehicleLabel(payload) });
  rows.push(...categoryDetailRows(payload));
  rows.push({ label: "Notes", value: payload.notes || "None" });
  rows.push({
    label: "Photos",
    value: payload.photos.length ? `${payload.photos.length} attached` : "None",
  });
  return rows.filter((row) => row.value);
}

function categoryDetailRows(payload: QuotePayload): DetailRow[] {
  if (payload.category === "remote-start") {
    return [
      { label: "Transmission", value: payload.transmission },
      { label: "Key Type", value: payload.startType },
      {
        label: "Preferred Remote",
        value: payload.preferredControl || "Not sure yet / Recommend for me",
      },
      { label: "DroneMobile", value: payload.droneMobile || "Not specified" },
    ];
  }
  if (payload.category === "lighting") {
    return [{ label: "Lighting Type", value: payload.lightingType }];
  }
  if (payload.category === "car-audio") {
    return [{ label: "Audio Upgrade", value: payload.audioUpgrade }];
  }
  if (payload.category === "rust-prevention") {
    return [
      { label: "Vehicle Class", value: payload.vehicleClass },
      { label: "Application Type", value: payload.applicationType },
    ];
  }
  return [{ label: "Accessory Type", value: payload.accessoryType }];
}

function formatTextEmail(payload: QuotePayload, rows: DetailRow[]): string {
  const lines = [
    "New quote request from the Kachemak Auto Specialties website",
    "",
    "Customer Info",
    `Name: ${payload.firstName} ${payload.lastName}`.trim(),
    `Phone: ${payload.phone}`,
    `Email: ${payload.email || "Not provided"}`,
    `Preferred Contact: ${payload.preferredContact}`,
    `Preferred Timeframe: ${payload.preferredTimeframe || "Not specified"}`,
    `How They Heard About Us: ${heardAboutLabel(payload)}`,
    "",
    "Vehicle Details",
    `Year: ${payload.year || "Not provided"}`,
    `Make: ${payload.make === "Other" ? payload.makeOther || "Other" : payload.make || "Not provided"}`,
    `Model: ${
      payload.make === "Other"
        ? payload.makeOther || "Not provided"
        : payload.model === "Other"
          ? payload.modelOther || "Not provided"
          : payload.model || "Not provided"
    }`,
  ];

  if (categoryUsesTrim(payload.category)) {
    lines.push(`Trim: ${payload.trimLevel || "Not provided"}`);
  }

  lines.push("", CATEGORY_LABELS[payload.category]);
  for (const row of categoryDetailRows(payload)) {
    lines.push(`${row.label}: ${row.value || "Not provided"}`);
  }

  lines.push("", "Notes:", payload.notes || "None");
  lines.push(
    "",
    payload.photos.length
      ? `Photos: ${payload.photos.length} attached`
      : "Photos: None",
  );
  lines.push("", "All submitted fields:");
  for (const row of rows) {
    lines.push(`${row.label}: ${row.value}`);
  }

  return lines.join("\n");
}

function formatHtmlEmail(payload: QuotePayload, rows: DetailRow[]): string {
  const customerName = escapeHtml(`${payload.firstName} ${payload.lastName}`.trim());
  const sections = [
    htmlSection("Customer Info", [
      { label: "Name", value: `${payload.firstName} ${payload.lastName}`.trim() },
      { label: "Phone", value: payload.phone },
      { label: "Email", value: payload.email || "Not provided" },
      { label: "Preferred Contact", value: payload.preferredContact },
      { label: "Preferred Timeframe", value: payload.preferredTimeframe || "Not specified" },
      { label: "How They Heard About Us", value: heardAboutLabel(payload) },
    ]),
    htmlSection("Vehicle Details", vehicleRows(payload)),
    htmlSection(CATEGORY_LABELS[payload.category], categoryDetailRows(payload)),
    htmlSection("Notes", [{ label: "Notes", value: payload.notes || "None" }]),
    htmlSection("Photos", [
      {
        label: "Photos",
        value: payload.photos.length ? `${payload.photos.length} attached` : "None",
      },
    ]),
    htmlSection("All submitted fields", rows),
  ];

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#0b0f14;color:#e8eef4;font-family:Arial,sans-serif;">
    <div style="max-width:640px;margin:0 auto;background:#121821;border:1px solid #243140;padding:24px;">
      <p style="margin:0 0 8px;color:#00f2ff;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;">Kachemak Auto Specialties</p>
      <h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;">New quote request</h1>
      <p style="margin:0 0 24px;color:#c5d0da;">${customerName} submitted a ${escapeHtml(CATEGORY_LABELS[payload.category])} request from the website.</p>
      ${sections.join("")}
    </div>
  </body>
</html>`;
}

function vehicleRows(payload: QuotePayload): DetailRow[] {
  const rows: DetailRow[] = [
    { label: "Year", value: payload.year || "Not provided" },
    {
      label: "Make",
      value: payload.make === "Other" ? "Other" : payload.make || "Not provided",
    },
    {
      label: payload.make === "Other" ? "Make / Model" : "Model",
      value:
        payload.make === "Other"
          ? payload.makeOther || "Not provided"
          : payload.model === "Other"
            ? payload.modelOther || "Not provided"
            : payload.model || "Not provided",
    },
  ];

  if (categoryUsesTrim(payload.category)) {
    rows.push({ label: "Trim", value: payload.trimLevel || "Not provided" });
  }

  rows.push({ label: "Vehicle", value: vehicleLabel(payload) || "Not provided" });
  return rows;
}

function htmlSection(title: string, rows: DetailRow[]): string {
  const items = rows
    .map(
      (row) => `<tr>
        <td style="padding:8px 12px 8px 0;color:#8ea0b0;vertical-align:top;white-space:nowrap;">${escapeHtml(row.label)}</td>
        <td style="padding:8px 0;color:#e8eef4;white-space:pre-wrap;">${escapeHtml(row.value || "Not provided")}</td>
      </tr>`,
    )
    .join("");

  return `<h2 style="margin:24px 0 8px;font-size:16px;color:#00f2ff;">${escapeHtml(title)}</h2>
    <table style="width:100%;border-collapse:collapse;">${items}</table>`;
}

function vehicleLabel(payload: QuotePayload): string {
  const make = payload.make === "Other" ? payload.makeOther : payload.make;
  const model =
    payload.make === "Other" ? "" : payload.model === "Other" ? payload.modelOther : payload.model;
  return [payload.year, make, model].filter(Boolean).join(" ");
}

function heardAboutLabel(payload: QuotePayload): string {
  if (!payload.heardAbout) return "Not specified";
  if (payload.heardAbout === "Other") {
    return payload.heardAboutOther ? `Other — ${payload.heardAboutOther}` : "Other";
  }
  return payload.heardAbout;
}

function categoryUsesTrim(category: QuoteCategoryId): boolean {
  return category === "lighting" || category === "car-audio" || category === "truck-accessories";
}

function asCategory(value: unknown): QuoteCategoryId {
  const category = asString(value);
  return isQuoteCategoryId(category) ? category : ("" as QuoteCategoryId);
}

function isQuoteCategoryId(value: string): value is QuoteCategoryId {
  return value in CATEGORY_LABELS;
}

function asPreferredContact(value: unknown): PreferredContact | "" {
  const contact = asString(value);
  return PREFERRED_CONTACTS.includes(contact as PreferredContact)
    ? (contact as PreferredContact)
    : "";
}

function isPreferredTimeframe(value: string): boolean {
  return (PREFERRED_TIMEFRAMES as readonly string[]).includes(value);
}

function isHeardAboutOption(value: string): boolean {
  return (HEARD_ABOUT_OPTIONS as readonly string[]).includes(value);
}

function asPhotos(value: unknown): QuotePhoto[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, MAX_PHOTOS + 1).map((item) => {
    if (!isRecord(item)) {
      return { filename: "", type: "", data: "" };
    }
    return {
      filename: asString(item.filename),
      type: asString(item.type),
      data: typeof item.data === "string" ? item.data.trim() : "",
    };
  });
}

function decodePhotoAttachments(
  photos: QuotePhoto[],
): { files: EmailAttachment[] } | { error: string } {
  const files: EmailAttachment[] = [];

  for (const [index, photo] of photos.entries()) {
    if (photo.type !== "image/jpeg") {
      return { error: "Photos must be JPEG images." };
    }
    const decoded = decodeBase64(photo.data);
    if (!decoded) {
      return { error: "One of the photos could not be read." };
    }
    if (decoded.byteLength === 0 || decoded.byteLength > MAX_PHOTO_BYTES) {
      return { error: "One of the photos is too large." };
    }
    if (decoded[0] !== 0xff || decoded[1] !== 0xd8) {
      return { error: "Photos must be JPEG images." };
    }
    files.push({
      filename: safePhotoFilename(photo.filename, index),
      type: "image/jpeg",
      content: decoded,
      disposition: "attachment",
    });
  }

  return { files };
}

function decodeBase64(value: string): Uint8Array | null {
  const raw = value.includes(",") ? value.slice(value.indexOf(",") + 1) : value;
  if (!raw) return null;
  try {
    const binary = atob(raw);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function safePhotoFilename(name: string, index: number): string {
  const cleaned = name.replace(/[^\w.-]+/g, "-").replace(/^-+|-+$/g, "");
  if (cleaned.toLowerCase().endsWith(".jpg") || cleaned.toLowerCase().endsWith(".jpeg")) {
    return cleaned;
  }
  return `quote-photo-${index + 1}.jpg`;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function json(body: unknown, status = 200, headers?: HeadersInit): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...headers,
    },
  });
}
