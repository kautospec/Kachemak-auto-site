const SHOP_EMAIL = "kautospec@gmail.com";
const FROM_EMAIL = "quotes@kachemakautospecialties.com";
const FROM_NAME = "Kachemak Auto Specialties Website";

const CATEGORY_LABELS = {
  "remote-start": "Remote Start",
  lighting: "Lighting",
  "car-audio": "Car Audio",
  "rust-prevention": "Rust Prevention & Undercoating",
  "truck-accessories": "Truck Accessories",
} as const;

type QuoteCategoryId = keyof typeof CATEGORY_LABELS;

type QuotePayload = {
  category: QuoteCategoryId;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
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
};

type DetailRow = { label: string; value: string };

interface Env {
  ASSETS: Fetcher;
  EMAIL: SendEmail;
}

const FIELD_LIMITS: Record<keyof QuotePayload, number> = {
  category: 40,
  firstName: 80,
  lastName: 80,
  phone: 40,
  email: 254,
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

  const customerName = `${payload.firstName} ${payload.lastName}`.trim();
  const vehicle = vehicleLabel(payload);
  const service = CATEGORY_LABELS[payload.category];
  const subject = `New Quote Request: ${service} — ${vehicle || "Vehicle TBD"} (${customerName})`;
  const rows = quoteRows(payload);

  try {
    const result = await env.EMAIL.send({
      to: SHOP_EMAIL,
      from: { email: FROM_EMAIL, name: FROM_NAME },
      replyTo: { email: payload.email, name: customerName },
      subject,
      text: formatTextEmail(payload, rows),
      html: formatHtmlEmail(payload, rows),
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
  };
}

function validatePayload(payload: QuotePayload): string | null {
  if (!isQuoteCategoryId(payload.category)) {
    return "Select a service category.";
  }
  if (!payload.firstName || !payload.lastName || !payload.phone || !payload.email) {
    return "First name, last name, phone number, and email are required.";
  }
  if (!isValidEmail(payload.email)) {
    return "Enter a valid email so we can send the quote back.";
  }

  for (const [key, limit] of Object.entries(FIELD_LIMITS) as [keyof QuotePayload, number][]) {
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
    { label: "Email", value: payload.email },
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
  rows.push({ label: "Notes", value: payload.notes });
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
    `Email: ${payload.email}`,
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
      { label: "Email", value: payload.email },
    ]),
    htmlSection("Vehicle Details", vehicleRows(payload)),
    htmlSection(CATEGORY_LABELS[payload.category], categoryDetailRows(payload)),
    htmlSection("Notes", [{ label: "Notes", value: payload.notes || "None" }]),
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
