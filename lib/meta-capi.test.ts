import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { buildMetaLeadEvent, hashEmail, normalizePhone, sendMetaLead } from "./meta-capi.ts";

const sha = (v: string) => createHash("sha256").update(v).digest("hex");

test("hashes normalized email and Nigerian phone", () => {
  assert.equal(hashEmail("  Head@School.ng "), sha("head@school.ng"));
  assert.equal(normalizePhone("0803 123 4567"), "2348031234567");
  assert.equal(normalizePhone("+234 803 123 4567"), "2348031234567");
});

test("builds a deduplicable Lead event without raw identifiers", () => {
  const event = buildMetaLeadEvent(
    { email: "head@school.ng", phone: "08031234567", eventSourceUrl: "https://schoolkit.ng/pioneer", customData: { form_id: "pioneer" } },
    "evt-1",
    123,
  );
  assert.equal(event.event_name, "Lead");
  assert.equal(event.event_id, "evt-1");
  assert.deepEqual((event.user_data as { em: string[] }).em, [sha("head@school.ng")]);
  assert.deepEqual((event.user_data as { ph: string[] }).ph, [sha("2348031234567")]);
  assert.ok(!JSON.stringify(event).includes("head@school.ng"));
  assert.ok(!JSON.stringify(event).includes("08031234567"));
});

test("missing token is reported, never thrown", async () => {
  delete process.env.META_CAPI_ACCESS_TOKEN;
  const result = await sendMetaLead({ eventSourceUrl: "https://schoolkit.ng/pioneer" });
  assert.equal(result.status, "not_configured");
  assert.ok(result.eventId);
});
