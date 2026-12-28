import { createHash, randomUUID } from "node:crypto";

/**
 * Server-side Meta Conversions API `Lead`.
 *
 * Why: the browser Pixel only loads after cookie consent, so ad visitors who
 * ignore/decline the banner never fire PageView/Lead and Ads Manager reports
 * zero Website Leads even when forms are submitted. A confirmed form
 * submission is a first-party conversion the visitor consented to (contact
 * consent on the form), so we report it server-side with hashed identifiers.
 * The browser event (when the Pixel did load) reuses the same event_id, so
 * Meta deduplicates the pair instead of double-counting.
 *
 * Never throws and never blocks the lead: a missing token or a Meta outage
 * must not fail a school's submission.
 */

export const META_PIXEL_ID = process.env.META_PIXEL_ID ?? "887427910747946";

export interface MetaLeadInput {
  email?: string;
  phone?: string;
  eventSourceUrl: string;
  clientIp?: string;
  clientUserAgent?: string;
  fbp?: string;
  fbc?: string;
  customData?: Record<string, string | number | boolean>;
}

export type MetaLeadResult =
  | { status: "sent"; eventId: string }
  | { status: "not_configured"; eventId: string }
  | { status: "failed"; eventId: string };

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

export function hashEmail(email?: string): string | undefined {
  const normalized = email?.trim().toLowerCase();
  return normalized ? sha256(normalized) : undefined;
}

/** Nigerian numbers: 0803… -> 234803…; already-international kept as digits. */
export function normalizePhone(phone?: string): string | undefined {
  const digits = phone?.replace(/\D/g, "");
  if (!digits) return undefined;
  if (digits.startsWith("0")) return `234${digits.slice(1)}`;
  return digits;
}

export function hashPhone(phone?: string): string | undefined {
  const normalized = normalizePhone(phone);
  return normalized ? sha256(normalized) : undefined;
}

export function buildMetaLeadEvent(input: MetaLeadInput, eventId: string, eventTime = Math.floor(Date.now() / 1000)) {
  const em = hashEmail(input.email);
  const ph = hashPhone(input.phone);
  const userData: Record<string, unknown> = {};
  if (em) userData.em = [em];
  if (ph) userData.ph = [ph];
  const external = em ?? ph;
  if (external) userData.external_id = [external];
  if (input.clientIp) userData.client_ip_address = input.clientIp;
  if (input.clientUserAgent) userData.client_user_agent = input.clientUserAgent;
  if (input.fbp) userData.fbp = input.fbp;
  if (input.fbc) userData.fbc = input.fbc;
  return {
    event_name: "Lead",
    event_time: eventTime,
    event_id: eventId,
    action_source: "website",
    event_source_url: input.eventSourceUrl,
    user_data: userData,
    ...(input.customData && Object.keys(input.customData).length ? { custom_data: input.customData } : {}),
  };
}

export function metaLeadInputFromRequest(
  request: { headers: Headers; url: string },
  fields: { email?: string; phone?: string; customData?: MetaLeadInput["customData"] },
): MetaLeadInput {
  const cookie = request.headers.get("cookie") ?? "";
  const readCookie = (name: string) => cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return {
    email: fields.email,
    phone: fields.phone,
    customData: fields.customData,
    eventSourceUrl: request.headers.get("referer") ?? new URL(request.url).origin,
    clientIp: forwarded || request.headers.get("x-real-ip") || undefined,
    clientUserAgent: request.headers.get("user-agent") ?? undefined,
    fbp: readCookie("_fbp"),
    fbc: readCookie("_fbc"),
  };
}

export async function sendMetaLead(
  input: MetaLeadInput,
  fetchImpl: typeof fetch = fetch,
): Promise<MetaLeadResult> {
  const eventId = randomUUID();
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) {
    console.warn("Meta Lead not sent: META_CAPI_ACCESS_TOKEN is not configured.");
    return { status: "not_configured", eventId };
  }
  try {
    const response = await fetchImpl(
      `https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          data: [buildMetaLeadEvent(input, eventId)],
          ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
        }),
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!response.ok) {
      console.error("Meta Lead CAPI failed:", response.status, await response.text().catch(() => ""));
      return { status: "failed", eventId };
    }
    return { status: "sent", eventId };
  } catch (error) {
    console.error("Meta Lead CAPI failed:", error instanceof Error ? error.message : error);
    return { status: "failed", eventId };
  }
}
