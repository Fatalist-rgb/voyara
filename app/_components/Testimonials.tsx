"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "../_lib/content";

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    style={{ transform: dir === "l" ? "rotate(180deg)" : "none" }}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Testimonials() {
  const items = testimonials.items;
  const [i, setI] = useState(0);
  const n = items.length;
  const startX = useRef<number | null>(null);

  const go = useCallback((d: number) => setI((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % n), 7000);
    return () => clearInterval(t);
  }, [n]);

  return (
    <section className="section tms" id="stories">
      <div className="wrap">
        <div className="tms__head reveal">
          <div>
            <span className="label">{testimonials.label}</span>
            <h2 className="h2" style={{ marginTop: 14 }}>{testimonials.title}</h2>
          </div>
          <div className="slider-ctrl">
            <button aria-label="Previous" onClick={() => go(-1)}><Arrow dir="l" /></button>
            <button aria-label="Next" onClick={() => go(1)}><Arrow dir="r" /></button>
          </div>
        </div>

        <div
          className="tms__track-w reveal"
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            if (dx > 60) go(-1);
            else if (dx < -60) go(1);
            startX.current = null;
          }}
        >
          <div className="tms__track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {items.map((t, idx) => (
              <div className="tms__slide" key={idx}>
                <div className="quote-mark">&rdquo;</div>
                <blockquote>{t.quote}</blockquote>
                <div className="t-name">{t.name}</div>
                <div className="t-trip">{t.trip}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="tms__dots">
          {items.map((_, idx) => (
            <button
              key={idx}
              className={idx === i ? "on" : ""}
              aria-label={`Story ${idx + 1}`}
              onClick={() => setI(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
