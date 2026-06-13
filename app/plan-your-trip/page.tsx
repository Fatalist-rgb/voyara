import type { Metadata } from "next";
import PlanForm from "../_components/PlanForm";

export const metadata: Metadata = {
  title: "Plan Your Trip",
  description:
    "Begin your bespoke journey with Voyara. Share your travel dream and one of our expert advisors will craft an itinerary designed entirely around you.",
};

const points = [
  { n: "1", h: "Share your dream", p: "Tell us where you long to go — or simply how you want to feel. No idea is too big or too vague." },
  { n: "2", h: "We design it", p: "Your advisor curates a tailored proposal: rare stays, private access and every detail handled." },
  { n: "3", h: "You travel", p: "Set off with concierge support from departure to return, present in every moment." },
];

export default function PlanYourTrip() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero__bg" style={{ backgroundImage: "url(/assets/cta-bg.jpg)" }} />
        <div className="page-hero__scrim" />
        <div className="wrap">
          <span className="eyebrow" style={{ color: "#fff" }}>Let&rsquo;s begin</span>
          <h1 className="display">Plan your journey</h1>
        </div>
      </section>

      <section className="section plan">
        <div className="wrap plan__grid">
          <aside className="plan__aside">
            <span className="label">How it works</span>
            <h2 className="h2" style={{ margin: ".4em 0 .6em" }}>
              Every great journey starts with a conversation
            </h2>
            <p>
              Share a few details below and we&rsquo;ll take it from there. There&rsquo;s no
              obligation and no cost to begin — just the start of something extraordinary.
            </p>
            <ul className="plan__points">
              {points.map((p) => (
                <li key={p.n}>
                  <span className="pp-n">{p.n}</span>
                  <div>
                    <h4>{p.h}</h4>
                    <p>{p.p}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
          <PlanForm />
        </div>
      </section>
    </>
  );
}
