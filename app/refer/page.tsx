import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, SITE_URL } from "@/lib/brand";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";
import { serializeJsonLd } from "@/lib/json-ld";

const TITLE = "Bring a School to SchoolKit, Earn up to ₦45,000 | Referral Programme";
const DESCRIPTION =
  "Know a school owner? Bring a school to SchoolKit and earn up to ₦45,000 per school, paid after the school is fully set up, actively using SchoolKit, and its first payment has cleared.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/refer` },
  openGraph: { images: [{ url: "https://schoolkit.ng/opengraph-image" }], title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/refer`, type: "website", siteName: BRAND.name },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const EARNINGS = [
  ["Starter school", "Up to 200 students", "₦11,250"],
  ["Growth school", "Up to 600 students", "₦22,500"],
  ["Professional school", "Up to 1,200 students", "₦45,000"],
];

const FAQS = [
  {
    question: "When exactly do I get paid?",
    answer:
      "After the school you introduced is fully set up on SchoolKit, actively using it, and its first payment has cleared, plus a 14-day refund window. Commission is then paid in the next weekly payout (minimum ₦5,000, to a bank account in your own name). From introduction to money is typically 3–6 weeks.",
  },
  {
    question: "Do I get paid for sign-ups?",
    answer:
      "No. There is no payment for sign-ups or clicks alone. Real school, real setup, real payment — then you get paid.",
  },
  {
    question: "What if the school is on the Free plan?",
    answer:
      "Free-plan schools (up to 100 students) earn no commission while they are free. If the school upgrades to a paid plan within 12 months, you earn the commission for that plan.",
  },
  {
    question: "What does the school get?",
    answer:
      "Free guided setup — we set up their classes, fees, term dates and logo with them — plus 50% off their first term on any paid plan, for schools registering by 31 January 2027 (we may extend the offer).",
  },
  {
    question: "What about very large schools (over 1,200 students)?",
    answer:
      "Enterprise schools are priced per school, so the commission is agreed with you in writing before you make the introduction. You will always know the amount before you do the work.",
  },
  {
    question: "Which schools do not earn commission?",
    answer:
      "Schools already registered or in talks with SchoolKit, schools on an earlier free-term founding offer, your own school, and schools you own or run. We confirm every introduction in writing before you do the work, so you know where you stand.",
  },
  {
    question: "Is commission taxed?",
    answer:
      "Commission is paid to a bank account in your own name, net of any tax we are required by law to deduct. You are responsible for your own tax affairs.",
  },
  {
    question: "Can the programme change or end?",
    answer:
      "We may change or close the programme with notice. Introductions we have already confirmed in writing are honoured on the terms in place when we confirmed them.",
  },
  {
    question: "How do I register as a referrer?",
    answer:
      "Message us on WhatsApp with your full name, location, and how you know school owners. We register you, give you your referral code, and confirm each school you introduce in writing. Your introduction is protected for 90 days; the first valid registration of a school wins.",
  },
];

export default function ReferPage() {
  const whatsapp = `https://wa.me/${BRAND.whatsapp.replace("+", "")}?text=${encodeURIComponent("Hello SchoolKit, I'd like to register as a referrer.")}`;

  return (
    <div className="feature-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd([{ name: "Refer a school", path: "/refer" }])) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(FAQS)) }} />

      <section className="feature-hero">
        <div className="wrap">
          <div className="eye">SchoolKit Referral Programme</div>
          <h1>Bring a school to SchoolKit. Earn up to ₦45,000.</h1>
          <p className="feature-lede">
            Know a school owner? You make the introduction, we handle the guided setup. Your commission is paid
            after the school is fully set up, actively using SchoolKit, and its first payment has cleared.
          </p>
          <div className="feature-actions">
            <a href={whatsapp} className="pill" target="_blank" rel="noopener noreferrer" data-location="refer-hero">
              Register on WhatsApp
            </a>
            <Link href="/get-started" className="text-link text-link-dark">
              See what schools get
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-sec">
        <div className="wrap">
          <h2>What you earn per school</h2>
          <div className="pricing-grid">
            {EARNINGS.map(([plan, size, amount]) => (
              <div key={plan} className="pricing-card">
                <h2>{plan}</h2>
                <div className="pricing-price">{amount}</div>
                <div className="pricing-size">{size}</div>
                <p>Paid after the school is set up, active, and its first payment has cleared.</p>
              </div>
            ))}
          </div>
          <div className="feature-card feature-card-tint pricing-offer">
            <p>
              No payment for sign-ups alone, no self-referrals, and schools already registered, in talks with
              SchoolKit, or on an earlier free-term founding offer do not earn commission — we confirm every introduction in writing before you do the work,
              so there are no surprises.
            </p>
          </div>
        </div>
      </section>

      <section className="feature-sec">
        <div className="wrap">
          <h2>How it works</h2>
          <div className="feature-card feature-card-tint pricing-offer">
            <p>
              1. Register on WhatsApp and get your referral code. 2. Introduce a school owner. 3. We set the
              school up with free guided setup and 50% off their first term. 4. When the school is fully on
              SchoolKit and its first payment has cleared, your commission is paid in the next weekly payout.
            </p>
          </div>
          <div className="feature-actions">
            <a href={whatsapp} className="pill" target="_blank" rel="noopener noreferrer" data-location="refer-how">
              Register as a referrer
            </a>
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
        </div>
      </section>
    </div>
  );
}
