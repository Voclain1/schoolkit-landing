import type { Metadata } from "next";
import Link from "next/link";
import "../homepage.css";
import "./get-started.css";
import PioneerLeadForm from "@/components/PioneerLeadForm";
import { serializeJsonLd } from "@/lib/json-ld";

const URL = "https://schoolkit.ng/get-started";
const TITLE = "Get Started with SchoolKit | Free Guided Setup + 50% Off First Term";
const DESCRIPTION = "Free guided setup and 50% off your first term for Nigerian private schools, Creche to SSS. We set up your classes, fees, term dates and logo with you.";
const faqs = [
  ["What does the resumption offer include?", "Free guided setup, plus 50% off your first term on any paid plan, for schools that register by 31 January 2027 (we may extend the offer). Schools with up to 100 students can start on the Free plan. We tell you the exact amount for your school before you start. Already agreed a different offer with us? We will honour it — message us on WhatsApp."],
  ["Do we need a payment card to start?", "No. A card is not required to talk to us or to begin your guided setup."],
  ["Do we get a school website?", "Yes. Every school gets its own website at yourschool.schoolkit.ng, with a cover photo, welcome and About us, and a parent portal for fees, results and announcements. Both are free on every plan."],
  ["Will someone help us set it up?", "Yes. We set up your classes, fees, term dates and logo with you. Guided setup access lasts 60 minutes and every action is audited."],
  ["What happens after the first term?", "You continue at the standard plan price for your school size. We tell you the exact amount before you start, so there are no surprises."],
  ["Is this suitable for a small private school?", "Yes. SchoolKit is designed for Nigerian private schools of different sizes. We will recommend the setup and plan that match your student population and workflow."],
  ["What happens after I submit my school’s details?", "We reply on WhatsApp the same day in working hours to understand your current process and book your setup slot. Want a faster reply? Message us on WhatsApp straight away."],
];

export const metadata: Metadata = { title: TITLE, description: DESCRIPTION, alternates: { canonical: URL }, openGraph: { images: [{ url: "https://schoolkit.ng/opengraph-image" }], title: TITLE, description: DESCRIPTION, url: URL, type: "website", siteName: "SchoolKit" }, twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION } };


const included = [
  ["01", "Guided school setup", "We set up your classes, fees, term dates and logo with you. Access lasts 60 minutes and every action is audited."],
  ["02", "Half price first term", "50% off your first term on any paid plan, so you start the term ready without paying full price up front."],
  ["03", "A price you can plan around", "We tell you the exact first-term amount and the standard price after it before you start. No surprises."],
  ["04", "Your school website and parent portal", "Your own page at yourschool.schoolkit.ng, with a cover photo, welcome and About us, plus a portal where parents see fees, results and announcements. Free on every plan, and yours to keep."],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{diagonal ? <path d="M6 18 18 6M6 6h12v12" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}</svg>;
}

function DashboardPreview() {
  return (
    <figure className="pn-scene">
      <div className="pn-handnote" aria-hidden="true">Your school. A little clearer.<svg viewBox="0 0 100 45"><path d="M4 4Q20 50 83 23M69 17l17 5-9 14" /></svg></div>
      <div className="pn-dashboard"><div className="pn-browser"><span className="pn-browser-dots" aria-hidden="true"><i /><i /><i /></span><span>schoolkit.ng / demo school</span><span className="pn-preview-label">Real product · Demo data</span></div><img className="pn-product-shot" src="/product/schoolkit-dashboard-demo.webp" width={1400} height={699} alt="SchoolKit dashboard for a demo school showing 13 enrolled students, ₦20,000 in fees collected and ₦40,000 outstanding" fetchPriority="high" /></div>
      <div className="pn-floating"><span aria-hidden="true">✓</span><div><b>You bring the school.</b><small>We help with the setup.</small></div></div>
      <figcaption>Real SchoolKit screen with demo data. No real school records.</figcaption>
    </figure>
  );
}

export default function GetStartedPage() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) };

  return (
    <div className="sk-home pn-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <section className="pn-hero">
        <div className="wrap pn-hero-grid">
          <div className="pn-hero-copy">
            <p className="pn-eyebrow"><span /> FREE GUIDED SETUP + 50% OFF FIRST TERM</p>
            <h1>Start the term ready.<br /><mark>Half price,</mark><br />set up with you.</h1>
            <p className="pn-lede">We’ll set up your classes, fees, term dates and logo with you — free. Schools that register by 31 January 2027 also get 50% off their first term. Fees, report cards, attendance, parents and staff payroll — Creche to SSS.</p>
            <div className="pn-actions"><a className="pn-button pill" href="#setup">Set up my school <Arrow diagonal /></a><Link className="pn-secondary" href="/demo"><span className="pn-play" aria-hidden="true">▶</span> Watch the walkthrough</Link></div>
            <p className="pn-reassurance"><span>✓ No setup fee</span><span>✓ No card required</span><span>✓ No long-term commitment</span></p>
          </div>
          <DashboardPreview />
        </div>
        <div className="wrap pn-facts"><div><strong>50% off first term</strong><span>On any paid plan</span></div><div><strong>Free guided setup</strong><span>Set up alongside our team</span></div><div><strong>Free up to 100 students</strong><span>Start small, grow when ready</span></div><div><span className="pn-made">MADE FOR NIGERIAN<br /><b>PRIVATE SCHOOLS.</b></span></div></div>
      <div className="wrap pn-proof"><p><strong>Real setup, done with the school:</strong> an 800-student school in Onne configured with 16 classes, fees for every class, term dates and logo.</p></div>
      </section>

      <section className="pn-section" aria-labelledby="pn-work-heading">
        <div className="wrap">
          <div className="pn-heading"><div><p className="pn-eyebrow">LESS CHASING. MORE CLARITY.</p><h2 id="pn-work-heading">The work you already do.<br /><em>A better way to do it.</em></h2></div><p>Give your bursar, teachers and school leaders one connected place to find the answers they need.</p></div>
          <div className="pn-feature-grid">
            <article className="pn-feature pn-finance"><div className="pn-feature-label"><span>01 / FEES & PAYMENTS</span><Arrow diagonal /></div><h3>Know what’s paid.<br />And what’s still due.</h3><p>Keep bills, part payments, balances and receipts with the right student. Spend less time piecing together bank alerts and spreadsheets.</p><figure className="pn-shot"><img src="/product/schoolkit-invoice-demo.webp" width={1400} height={642} loading="lazy" alt="SchoolKit invoice for a fictional demo student showing ₦30,000 outstanding from a ₦50,000 term invoice, partly paid" /><figcaption>Student invoice · Demo data</figcaption></figure><Link className="pn-secondary" href="/features/school-fees-management-software">Explore fee management <Arrow /></Link></article>
            <article className="pn-feature pn-academics"><div className="pn-feature-label"><span>02 / RESULTS & REPORTS</span><Arrow diagonal /></div><h3>From scores<br />to something parent-ready.</h3><p>Record marks, calculate grades and prepare report cards through an approval workflow. Keep results connected to the student’s record.</p><figure className="pn-shot"><img src="/product/schoolkit-report-card-demo.webp" width={1400} height={699} loading="lazy" alt="SchoolKit report card for a fictional demo student showing English Language 86, Mathematics 74, an 80 percent average and first position" /><figcaption>Report card · Demo data</figcaption></figure><Link className="pn-secondary" href="/features/result-management-software">Explore results & reports <Arrow /></Link></article>
            <article className="pn-feature pn-everyday"><span className="pn-round-icon" aria-hidden="true">✓</span><div><p className="pn-feature-label">03 / STAFF, WALLET &amp; COLLECTION</p><h3>Creche to SSS. Staff included.</h3><p>HR and payroll with leave, cover and payslips — included on paid plans. A student wallet parents can top up small-small, off until you turn it on. Direct transfers to your school account matched by unique student reference.</p></div><div className="pn-shot-grid"><figure className="pn-shot"><img src="/product/schoolkit-finance-overview-demo.webp" width={1400} height={699} loading="lazy" alt="SchoolKit finance overview for a demo school showing ₦60,000 billed, ₦20,000 collected, ₦40,000 outstanding and three debtors" /><figcaption>Finance overview · Demo data</figcaption></figure><figure className="pn-shot"><img src="/product/schoolkit-payroll-demo.webp" width={1400} height={699} loading="lazy" alt="SchoolKit payroll screen for a demo school showing an approved December 2026 payroll run" /><figcaption>Staff payroll · Demo data</figcaption></figure></div><Link className="pn-secondary" href="/features">See the platform <Arrow /></Link></article>
          </div>
        </div>
      </section>

      <section className="pn-section pn-offer" aria-labelledby="pn-offer-heading">
        <div className="wrap pn-offer-grid">
          <div className="pn-offer-copy"><p className="pn-eyebrow">MORE THAN A LOGIN LINK</p><h2 id="pn-offer-heading">A proper start.<br /><em>With people beside you.</em></h2><p>Moving your school’s work into a new system takes care. You won’t have to figure it all out on your own.</p><a className="pn-button pn-button-cream" href="#setup">Let’s set up your school <Arrow diagonal /></a><p className="pn-offer-small">Built around your school’s size and workflow.</p></div>
          <div className="pn-offer-card"><div className="pn-offer-price"><div><span>YOUR FIRST TERM</span><strong>50% OFF<span> any paid plan</span></strong></div><span className="pn-offer-seal">RESUMPTION<br />OFFER</span></div><div className="pn-included">{included.map(([number, title, body]) => <div key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}</div><div className="pn-price-table" role="table" aria-label="Plan pricing per term, first term half price">
            <div className="pn-price-row pn-price-head" role="row"><span>Plan</span><span>Students</span><span>Per term</span><span>First term</span></div>
            <div className="pn-price-row" role="row"><span>Free</span><span>Under 100</span><span>₦0</span><strong>₦0</strong></div>
            <div className="pn-price-row" role="row"><span>Starter</span><span>Up to 200</span><span><s>₦45,000</s></span><strong>₦22,500</strong></div>
            <div className="pn-price-row" role="row"><span>Growth</span><span>Up to 600</span><span><s>₦90,000</s></span><strong>₦45,000</strong></div>
            <div className="pn-price-row" role="row"><span>Professional</span><span>Up to 1,200</span><span><s>₦180,000</s></span><strong>₦90,000</strong></div>
            <div className="pn-price-row" role="row"><span>Enterprise</span><span>Over 1,200</span><span>Custom</span><strong>Custom</strong></div>
          </div>
          <p className="pn-price-foot">Prices are per term. Your first term is half price; the normal price applies from your second term. <Link href="/pricing">See full pricing</Link></p>
          <p className="pn-offer-note">No setup fee. No card required to talk to us. We tell you the exact amount before you start. Offer ends 31 January 2027; we may extend it. Already agreed a different offer with us? We will honour it.</p></div>
        </div>
      </section>

      <section className="pn-section pn-process" aria-labelledby="pn-process-heading"><div className="wrap"><div className="pn-heading"><div><p className="pn-eyebrow">ONE PRACTICAL STEP AT A TIME</p><h2 id="pn-process-heading">You bring your school.<br /><em>We help with the next steps.</em></h2></div><p>Choose a staff member to coordinate with us. We’ll work with your team on a setup that fits your school.</p></div><ol className="pn-timeline"><li><span className="pn-step-number">01</span><h3>Let’s talk about your school.</h3><p>Share your details below, or message us on WhatsApp. We reply the same day in working hours and book your setup slot with you.</p></li><li><span className="pn-step-number">02</span><h3>Get set up, together.</h3><p>We’ll guide your appointed contact through configuration and help prepare your initial school records.</p></li><li><span className="pn-step-number">03</span><h3>Make it part of your day.</h3><p>Use SchoolKit for your real school day — fees, attendance, results and parents in one place.</p></li></ol></div></section>

      <section className="pn-section pn-setup-section" id="setup" aria-labelledby="pn-setup-heading"><div className="wrap pn-setup-grid">
        <aside className="pn-setup-aside"><p className="pn-eyebrow">YOUR SCHOOL’S NEXT CHAPTER</p><h2 id="pn-setup-heading">Let’s make<br />the school day<br /><mark>a little easier.</mark></h2><p>Tell us where your school is today. We’ll help you work out where SchoolKit can make a difference.</p><div className="pn-next"><span>WHAT HAPPENS NEXT</span><p><b>A conversation, not a commitment.</b> We reply on WhatsApp the same day in working hours and book your setup slot with you.</p></div><ul className="pn-setup-checks"><li>50% off your first term (register by 31 January 2027)</li><li>Free school website and parent portal</li><li>Guided school setup</li><li>Exact price told to you before you start</li></ul><a className="pn-secondary" href="https://wa.me/2349113058451?text=Hello%20SchoolKit%2C%20I%27d%20like%20to%20discuss%20the%20guided%20setup%20offer." data-location="get-started-setup">Prefer to talk? WhatsApp us <Arrow diagonal /></a></aside>
        <div className="pn-form-shell"><PioneerLeadForm /></div>
      </div></section>

      <section className="pn-section" aria-labelledby="pn-faq-heading"><div className="wrap pn-faq-grid"><div><p className="pn-eyebrow">BEFORE YOU GET STARTED</p><h2 id="pn-faq-heading">Good questions.<br /><em>Clear answers.</em></h2><p className="pn-faq-intro">Anything else on your mind? <a href="https://wa.me/2349113058451" data-location="get-started-faq">Ask our team.</a></p></div><div className="pn-faqs">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="pn-closing"><div className="wrap"><div className="pn-closing-card"><p className="pn-eyebrow">RESUMPTION IS CLOSE. START READY.</p><h2>Give your school<br /><mark>a clearer day.</mark></h2><p>Free guided setup, half price first term.<br />A team to help you start.</p><a className="pn-button pill" href="#setup">Set up my school <Arrow diagonal /></a><span>No setup fee · No card required</span></div></div></section>
      <div className="pn-sticky-cta"><a className="pn-button" href="#setup">Get started</a><a className="pn-sticky-wa" href="https://wa.me/2349113058451?text=Hello%20SchoolKit%2C%20I%27d%20like%20to%20discuss%20the%20guided%20setup%20offer.">WhatsApp</a></div>
    </div>
  );
}
