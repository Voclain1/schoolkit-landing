import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, PLANS, SITE_URL, formatNaira } from "@/lib/brand";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";
import { serializeJsonLd } from "@/lib/json-ld";

const TITLE = "School Management Software Pricing in Nigeria | SchoolKit";
const DESCRIPTION =
  "SchoolKit pricing in Nigeria: free for up to 50 students, then from ₦45,000 per term. Compare per-term plans for private schools.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: { images: [{ url: "https://schoolkit.ng/opengraph-image" }], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/pricing`, type: "website", siteName: BRAND.name },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    question: "How much does SchoolKit cost?",
    answer:
      "SchoolKit is free for schools with up to 50 students. Paid plans are billed per term: Starter is ₦45,000 for up to 200 students, Growth is ₦90,000 for up to 600 students and Professional is ₦180,000 for up to 1,200 students. Larger schools get custom Enterprise pricing.",
  },
  {
    question: "Is the Free plan really free?",
    answer:
      "Yes. The Free plan has no time limit. It covers up to 50 students with student records, attendance tracking, basic fee tracking, and fee collection by direct bank transfer or Paystack, with digital receipts. It also includes your own school website, with a cover photo, a welcome line and an About us section, and a parent portal where parents see fees, results and announcements.",
  },
  {
    question: "Do we get a school website on the Free plan?",
    answer:
      "Yes. Every school gets its own website at yourschool.schoolkit.ng, with your logo, a cover photo, a welcome line, an About us section, your upcoming events and announcements, and sign-in for parents, staff and students. Paid plans add news posts, quick facts, a photo gallery, leadership profiles and an admissions box.",
  },
  {
    question: "How much is that per student?",
    answer:
      "On the Starter plan a full 200-student school pays ₦45,000 a term, which is ₦225 per student per term, or ₦675 per student for a three-term year.",
  },
  {
    question: "Is there a discount for paying yearly?",
    answer: "Yes. Paying for the whole year instead of term by term saves 10%. The resumption offer (50% off your first term, for schools registering by 31 January 2027) applies to that first term and does not stack with the yearly discount on the same term.",
  },
  {
    question: "Are there hidden fees?",
    answer:
      "No hidden SchoolKit fees. Paystack transaction charges apply only to online payments through Paystack; direct bank transfer to your school account has no Paystack charge. Email and in-app messages to parents are free on every plan; only SMS and WhatsApp messaging are charged, where your school chooses to use them. We state both plainly before you subscribe.",
  },
  {
    question: "Is there an extra charge for the student wallet?",
    answer:
      "There is no separate wallet subscription. The student wallet is a school setting — off by default, switched on by the school when it is ready — and top-ups go through the same online payment route as fee payments, so the payment provider's standard transaction charge applies just as it does to an invoice payment. The money settles to the school's own bank account; the wallet is the record of each student's credit balance.",
  },
  {
    question: "What happens if our school grows past our plan's limit?",
    answer:
      "You move up to the next plan. Your data, settings and history stay exactly as they are, so there is nothing to re-enter.",
  },
];

export default function PricingPage() {
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${BRAND.name} school management software`,
    description: BRAND.oneLiner,
    brand: { "@type": "Brand", name: BRAND.name },
    url: `${SITE_URL}/pricing`,
    offers: PLANS.filter((plan) => plan.pricePerTerm !== null).map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: String(plan.pricePerTerm),
      priceCurrency: "NGN",
      url: `${SITE_URL}/pricing`,
      availability: "https://schema.org/InStock",
      description: `Per term, up to ${plan.maxStudents?.toLocaleString("en-NG")} students. ${plan.summary}`,
    })),
  };

  return (
    <div className="feature-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd([{ name: "Pricing", path: "/pricing" }])) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(FAQS)) }} />

      <section className="feature-hero">
        <div className="wrap">
          <div className="eye">Pricing</div>
          <h1>Simple, honest pricing for Nigerian schools</h1>
          <p className="feature-lede">
            Free for up to 50 students. Paid plans are billed per term, sized by the number of students, with no hidden SchoolKit fees. Paystack transaction charges apply only to online payments through Paystack; direct bank transfer to your school account has no Paystack charge. Pay yearly and save 10%.
          </p>
        </div>
      </section>

      <section className="feature-sec">
        <div className="wrap">
          <div className="pricing-grid">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`pricing-card${plan.name === "Starter" ? " is-popular" : ""}`}>
                {plan.name === "Starter" && <div className="pricing-badge">Most popular</div>}
                <h2>{plan.name}</h2>
                <div className="pricing-price">
                  {plan.pricePerTerm === null ? "Custom" : formatNaira(plan.pricePerTerm)}
                  {plan.pricePerTerm !== null && <span> / term</span>}
                </div>
                <div className="pricing-size">
                  {plan.maxStudents === null
                    ? "1,200+ students"
                    : `Up to ${plan.maxStudents.toLocaleString("en-NG")} students`}
                </div>
                <p>{plan.summary}</p>
              </div>
            ))}
          </div>
          <div className="feature-actions">
            <a href={BRAND.signupUrl} className="pill">
              Start now
            </a>
            <a
              href={`https://wa.me/${BRAND.whatsapp.replace("+", "")}?text=${encodeURIComponent("Hi SchoolKit, I'd like to ask about pricing")}`}
              className="text-link text-link-dark"
              target="_blank"
              rel="noopener noreferrer"
              data-location="pricing"
            >
              Ask about pricing on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="feature-sec">
        <div className="wrap">
          <h2>Student wallet</h2>
          <div className="feature-card feature-card-tint pricing-offer">
            <p>
              Off by default — your school chooses whether to turn it on. When it is on, parents can add any amount
              ahead of fees and the balance carries forward from term to term, while the money settles to your
              school&apos;s own bank account. It is a SchoolKit ledger record, not a bank account, so no BVN is
              needed for the student. <Link href="/features/student-wallet">How the student wallet works</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="feature-sec">
        <div className="wrap">
          <h2>Start this term for half price</h2>
          <div className="feature-card feature-card-tint pricing-offer">
            <p>
              Schools that register by 31 January 2027 get free guided setup and 50% off their first term on any paid plan (we may extend the offer). The parent portal, private inbox and email announcements are free on any plan; only SMS and WhatsApp messaging are charged. HR/payroll, Branches, Smart Attendance gate QR, ID cards, CBT and AI features are included on paid plans. Already agreed a different offer with us? We will honour it — message us. <Link href="/get-started">Get started</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="feature-sec">
        <div className="wrap">
          <h2>Frequently asked questions</h2>
          <div className="feature-faqs">
            {FAQS.map((faq) => (
              <details key={faq.question} className="feature-faq">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="pricing-more">
            Comparing options? Read{" "}
            <Link href="/blog/school-management-software-pricing-nigeria">
              what Nigerian schools pay for school management software
            </Link>{" "}
            and <Link href="/blog/free-school-management-software-nigeria">what free plans really include</Link>.
          </p>
        </div>
      </section>

      <section className="feature-final">
        <div className="wrap">
          <h2>Start free today</h2>
          <p>Free for up to 50 students. Upgrade only when your school is ready.</p>
          <a href={BRAND.signupUrl} className="pill">
            Sign up your school
          </a>
        </div>
      </section>
    </div>
  );
}
