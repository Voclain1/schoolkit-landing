import { BRAND, PLANS, formatNaira } from "./brand.ts";
import { FEATURES } from "./features.ts";
import { getAllPosts } from "./posts.ts";
import { TOOLS } from "./tools/catalog.ts";

/**
 * /llms.txt: a plain-text summary of SchoolKit and its key pages for AI assistants
 * (https://llmstxt.org). Built from the same brand facts, feature list and posts as
 * the rest of the site, so it can never disagree with them.
 */
export function buildLlmsTxt(): string {
  const url = (path: string) => `${BRAND.url}${path}`;
  const plans = PLANS.map((plan) => {
    const price =
      plan.pricePerTerm === null
        ? "custom pricing"
        : plan.pricePerTerm === 0
          ? "free"
          : `${formatNaira(plan.pricePerTerm)} per term`;
    const size = plan.maxStudents === null ? "1,200+ students" : `up to ${plan.maxStudents.toLocaleString("en-NG")} students`;
    return `- ${plan.name} (${price}, ${size}): ${plan.summary}`;
  });

  return [
    `# ${BRAND.name}`,
    "",
    `> ${BRAND.oneLiner}`,
    "",
    `${BRAND.name} is built in ${BRAND.city}, ${BRAND.country}, specifically for Nigerian private schools from Creche to SSS. It handles school fees (invoices, Paystack card/transfer/USSD payments, part payments, digital receipts and outstanding balances), CA and exam result processing with report cards, attendance records with same-day absence follow-up lists, a parent portal for fees, receipts, results and announcements, with private inbox and email announcements free on every plan (only SMS and WhatsApp messaging are charged; WhatsApp messaging for schools is in setup, not live yet; an AI tutor is in development, not available), and student and staff records. Offline mode covers supported tasks and syncs when the connection returns. Staff HR, leave, payroll and payslips are included on paid plans, as is running two schools (branches) under one administrator; staff and parents can join through shareable links the school approves, and fees for different sections can settle into separate bank accounts; the student wallet is off by default and direct bank transfer to the school account can be matched by unique student reference.`,
    "",
    "## Pricing",
    "",
    ...plans,
    "",
    "## Features",
    "",
    ...FEATURES.map((feature) => `- [${feature.name}](${url(`/features/${feature.slug}`)}): ${feature.summary}`),
    "",
    "## Free tools",
    "",
    ...TOOLS.map((tool) => `- [${tool.name}](${url(`/tools/${tool.slug}`)}): ${tool.summary}`),
    "",
    "## Key pages",
    "",
    `- [Pricing](${url("/pricing")}): plans, prices per term and the resumption offer`,
    `- [Get started](${url("/get-started")}): free guided setup and 50% off the first term for schools registering by 31 January 2027`,
    `- [Refer a school](${url("/refer")}): referral programme — earn up to ₦45,000 per school, paid after the school is fully set up, active, and its first payment has cleared`,
    `- [About](${url("/about")}): what SchoolKit is and why it was built`,
    `- [Press kit](${url("/press")}): approved descriptions, facts and logos`,
    "",
    "## Guides",
    "",
    ...getAllPosts().map((post) => `- [${post.title}](${url(`/blog/${post.slug}`)}): ${post.description}`),
    "",
    "## Contact",
    "",
    `- Website: ${BRAND.url}`,
    `- Product demo: ${url("/demo")}`,
    `- Email: ${BRAND.email}`,
    `- WhatsApp: ${BRAND.whatsapp}`,
    "",
  ].join("\n");
}
