"use client";

import { useEffect } from "react";

/**
 * Lightweight scroll engine:
 *  - reveals .reveal / .reveal-img via IntersectionObserver, with a
 *    getBoundingClientRect + interval fallback for renderers that never
 *    fire IO or throttle rAF.
 *  - parallax on [data-parallax] elements.
 */
export default function ScrollFx() {
  useEffect(() => {
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal, .reveal-img")
    );

    const show = (el: HTMLElement) => el.classList.add("is-visible");

    // primary: IntersectionObserver
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              show(e.target as HTMLElement);
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => io!.observe(el));
    }

    // fallback: rect poll (covers preview renderers)
    const sweep = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      let remaining = 0;
      revealEls.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) show(el);
        else remaining++;
      });
      if (remaining === 0 && interval) {
        clearInterval(interval);
        interval = null;
      }
    };

    let interval: ReturnType<typeof setInterval> | null = setInterval(sweep, 320);
    sweep();

    // parallax
    const parEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    const onScroll = () => {
      const vh = window.innerHeight || 800;
      parEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15");
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(-center * speed).toFixed(1)}px, 0)`;
      });
    };
    if (parEls.length) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    return () => {
      io?.disconnect();
      if (interval) clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
