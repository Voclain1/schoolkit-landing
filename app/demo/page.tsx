import type { Metadata } from "next";
import DemoViewTracker from "@/components/DemoViewTracker";

const SITE_URL = "https://schoolkit.ng";
const APP_URL = "https://app.schoolkit.ng";

// Self-hosted recording of the real admin/setup flow (Dec 30, 2026 cut).
// Served from public/ so the page sets no third-party cookies at all.
const VIDEO_ID = "admin-setup-v3-dec30";
const VIDEO_SRC = "/demo/schoolkit-admin-setup-demo.mp4";
const VIDEO_POSTER = "/product/schoolkit-dashboard-demo.webp";

// What the recording walks through, in order.
const STEPS = [
  { title: "Create your school", body: "Sign up and set up your school in minutes." },
  { title: "Classes and term", body: "Your class levels, academic year, term and fees." },
  { title: "Add students", body: "Bring your students in and place them in the right classes." },
  { title: "Staff and parents", body: "Invite staff with the right roles and add parents." },
  { title: "Fees and invoices", body: "See fees, invoices and payments in one place." },
  { title: "Install the app", body: "Put SchoolKit on your phone's home screen." },
];

const TITLE = "SchoolKit Demo — See How SchoolKit Works";
const DESCRIPTION =
  "A walkthrough of setting up a school on SchoolKit: create the school, set classes, term and fees, add students, invite staff and parents, and install the app.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/demo` },
  openGraph: { images: [{ url: "https://schoolkit.ng/opengraph-image" }],
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/demo`,
    type: "website",
    siteName: "SchoolKit",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function DemoPage() {
  return (
    <div className="demo-page">
      <DemoViewTracker targetId="demo-stage" videoId={VIDEO_ID} videoTitle="SchoolKit product demo" />

      <div className="demo-intro">
        <h1>See how SchoolKit works</h1>
        <p>A walkthrough of setting up a school, end to end.</p>
      </div>

      {/* Full-bleed dark band: the video is the page, not a card on it. */}
      <div className="demo-stage" id="demo-stage">
        <div className="demo-stage-in">
          <video
            src={VIDEO_SRC}
            poster={VIDEO_POSTER}
            controls
            preload="metadata"
            playsInline
            aria-label="SchoolKit product demo"
          />
        </div>
      </div>

      <div className="demo-body">
        <h2 className="demo-h2">What the video shows</h2>

        <ol className="demo-steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="demo-step-n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="demo-cta">
          <h2>Ready to set your school up?</h2>
          <a href={APP_URL} className="pill" data-location="demo-page">
            Get SchoolKit for Your School
          </a>
        </div>
      </div>
    </div>
  );
}
