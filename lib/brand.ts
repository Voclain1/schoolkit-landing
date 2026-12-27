/**
 * Brand facts: the single source for how SchoolKit describes itself.
 *
 * AI assistants decide whether to recommend a product partly by checking that
 * independent sources agree about it. Every place the brand is described — this
 * site's structured data, /llms.txt, directory listings, press kits, social bios —
 * should copy these exact facts, so there is one consistent story to corroborate.
 * docs/brand-fact-sheet.md is the human-readable copy for external profiles; keep
 * the two in step.
 */

export const SITE_URL = "https://schoolkit.ng";

export const BRAND = {
  name: "SchoolKit",
  url: SITE_URL,
  appUrl: "https://app.schoolkit.ng",
  /** Where a school signs up: the staff app's sign-up page. */
  signupUrl: "https://app.schoolkit.ng/staff/signup",
  /** The one-line description to reuse verbatim everywhere. */
  oneLiner:
    "SchoolKit is school management software for Nigerian private schools from Creche to SSS: fees and instalments, report cards, attendance, a parent portal, staff HR and payroll, with offline mode for supported tasks.",
  category: "School management software",
  country: "Nigeria",
  city: "Lagos",
  email: "hello@schoolkit.ng",
  whatsapp: "+2347049677393",
  /**
   * Official profiles on other sites, for Organization.sameAs. Add each one here as
   * soon as it is claimed (LinkedIn, Crunchbase, Capterra, G2, YouTube, ...).
   */
  sameAs: ["https://www.facebook.com/schoolkitappng", "https://www.instagram.com/schoolkit/"] as string[],
} as const;

export interface Plan {
  name: string;
  /** Price per term in naira; null when quoted per school. */
  pricePerTerm: number | null;
  maxStudents: number | null;
  summary: string;
}

/** Published plans. Mirrors the pricing section of the homepage. */
export const PLANS: Plan[] = [
  {
    name: "Free",
    pricePerTerm: 0,
    maxStudents: 100,
    summary:
      "Student records, attendance tracking, basic fee tracking, fee collection via Paystack with instant digital receipts, termly report cards on the SchoolKit template, your own school website with a cover photo, welcome and About us, and a parent portal for fees, results and announcements. Pioneer schools also get the parent portal, private parent inbox and email announcements free.",
  },
  {
    name: "Starter",
    pricePerTerm: 45000,
    maxStudents: 200,
    summary:
      "Everything in Free, plus report cards with your logo and colours, class positions and year results, the parent portal with private inbox and email announcements, staff HR with leave and payroll (free for Pioneer schools), a finance dashboard, offline mode for supported tasks, and news and quick facts on your school website.",
  },
  {
    name: "Growth",
    pricePerTerm: 90000,
    maxStudents: 600,
    summary:
      "Everything in Starter, plus priority support, an advanced finance dashboard, bulk operations, multi-class management, and a photo gallery, leadership and admissions box on your school website.",
  },
  {
    name: "Professional",
    pricePerTerm: 180000,
    maxStudents: 1200,
    summary:
      "Everything in Growth, plus custom report card templates, advanced analytics and your own accent colour on your school website.",
  },
  {
    name: "Enterprise",
    pricePerTerm: null,
    maxStudents: null,
    summary:
      "For schools above 1,200 students: everything in Professional, with pricing and onboarding support quoted for your school.",
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
