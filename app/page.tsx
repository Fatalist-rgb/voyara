import Link from "next/link";
import {
  hero, intro, promise, advisors, process as proc, inspire, press, finalCta,
} from "./_lib/content";
import Testimonials from "./_components/Testimonials";

const ArrowR = () => (
  <svg className="ar" width="16" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" style={{ backgroundImage: "url(/assets/hero-greece.jpg)" }} />
        <div className="hero__scrim" />
        <div className="wrap hero__inner">
          <span className="eyebrow reveal">{hero.eyebrow}</span>
          <h1 className="display reveal d1">{hero.title}</h1>
          <p className="hero__sub reveal d2">{hero.sub}</p>
          <div className="reveal d3">
            <Link href="/plan-your-trip" className="btn btn--solid">
              {hero.cta} <ArrowR />
            </Link>
          </div>
        </div>
        <div className="scroll-cue"><span>Scroll</span><i /></div>
      </section>

      {/* INTRO / value */}
      <section className="section intro center">
        <div className="wrap narrow">
          <span className="label reveal">{intro.label}</span>
          <h2 className="h2 reveal d1">{intro.title}</h2>
          <p className="lede reveal d2">{intro.body}</p>
          <div className="divider reveal d2" />
        </div>
      </section>

      {/* PROMISE */}
      <section className="section promise" id="promise">
        <div className="wrap">
          <div className="promise__head">
            <span className="eyebrow reveal">{promise.eyebrow}</span>
            <h2 className="h2 reveal d1" style={{ margin: ".3em 0 .55em" }}>{promise.title}</h2>
            <p className="lede reveal d2">{promise.intro}</p>
          </div>
          <div className="pillars">
            {promise.pillars.map((p, idx) => (
              <div className={`pillar reveal d${idx + 1}`} key={p.n}>
                <div className="pillar__num">{p.n}</div>
                <h3>{p.h}</h3>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
          <div className="promise__cta reveal">
            <Link href="/plan-your-trip" className="btn btn--gold">{promise.cta} <ArrowR /></Link>
          </div>
        </div>
      </section>

      {/* ADVISORS */}
      <section className="section advisors" id="advisors">
        <div className="wrap advisors__grid">
          <div className="advisors__imgs">
            <img className="a-main reveal-img" src="/assets/advisor-1.jpg" alt="Travel advisor planning a bespoke itinerary" />
            <img className="a-float reveal" src="/assets/advisor-2.jpg" alt="Curating travel details" />
          </div>
          <div className="advisors__text">
            <span className="label reveal">{advisors.label}</span>
            <h2 className="h2 reveal d1">{advisors.title}</h2>
            <p className="reveal d1">{advisors.body1}</p>
            <p className="reveal d2">{advisors.body2}</p>
            <div className="statline reveal d2">
              {advisors.stats.map((s) => (
                <div key={s.lbl}>
                  <div className="s-num">{s.num}</div>
                  <div className="s-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS band */}
      <section className="section process" id="process">
        <div className="process__bg" style={{ backgroundImage: "url(/assets/band-coast.jpg)" }} data-parallax="0.08" />
        <div className="process__scrim" />
        <div className="wrap">
          <span className="eyebrow reveal">{proc.eyebrow}</span>
          <h2 className="h2 reveal d1">{proc.title}</h2>
          <p className="lede reveal d2">{proc.lede}</p>
          <div className="steps">
            {proc.steps.map((s, idx) => (
              <div className={`step reveal d${idx + 1}`} key={s.h}>
                <div className="st-num">{s.n}</div>
                <h4>{s.h}</h4>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
          <Link href="/plan-your-trip" className="btn btn--outline reveal">{proc.cta} <ArrowR /></Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* INSPIRATION */}
      <section className="section inspire" id="inspiration">
        <div className="wrap">
          <div className="inspire__head">
            <div>
              <span className="eyebrow reveal">{inspire.eyebrow}</span>
              <h2 className="h2 reveal d1" style={{ marginTop: 10 }}>{inspire.title}</h2>
              <p className="lede reveal d1" style={{ marginTop: 12 }}>{inspire.sub}</p>
            </div>
            <Link href="/plan-your-trip" className="link-arrow reveal d2">{inspire.cta} <ArrowR /></Link>
          </div>
          <div className="inspire__grid">
            {inspire.cards.map((c, idx) => (
              <Link href="/plan-your-trip" className={`icard reveal d${idx + 1}`} key={c.h}>
                <img src={c.img} alt={c.h} />
                <div className="icard__body">
                  <span className="ic-k">{c.k}</span>
                  <h3>{c.h}</h3>
                  <p>{c.p}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRESS */}
      <section className="section press">
        <div className="wrap">
          <span className="label reveal">{press.label}</span>
          <div className="press__row reveal d1">
            {press.pubs.map((p) => (
              <span className={`pub s${p.s}`} key={p.name}>{p.name}</span>
            ))}
          </div>
          <div className="press__badges reveal d2">
            <img className="inc" src="/assets/badge-inc5000.svg" alt="Inc. 5000" />
            <img src="/assets/badge-virtuoso.png" alt="Virtuoso member" />
            <img src="/assets/badge-fortg.png" alt="Endorsed by Forbes Travel Guide" />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="finalcta">
        <div className="finalcta__bg" style={{ backgroundImage: "url(/assets/cta-bg.jpg)" }} data-parallax="0.06" />
        <div className="finalcta__scrim" />
        <div className="wrap">
          <span className="eyebrow reveal">{finalCta.eyebrow}</span>
          <h2 className="display reveal d1">{finalCta.title}</h2>
          <p className="reveal d2">{finalCta.sub}</p>
          <div className="reveal d2">
            <Link href="/plan-your-trip" className="btn btn--solid">{finalCta.cta} <ArrowR /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
