"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  { label: "The Promise", href: "/#promise" },
  { label: "The Voyara Way", href: "/#process" },
  { label: "Inspiration", href: "/#inspiration" },
  { label: "Stories", href: "/#stories" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`header${solid ? " is-solid" : ""}`}>
      <div className="wrap header__bar">
        <Link href="/" className="brand" aria-label="Voyara home">
          Voyara
          <small>Travel Studio</small>
        </Link>

        <nav className="nav" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="navlink">
              {l.label}
            </a>
          ))}
          <Link href="/plan-your-trip" className="btn--nav">
            Plan your trip
          </Link>
          <button
            className="burger"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <span /><span /><span />
          </button>
        </nav>
      </div>

      <div className={`mobile-menu${open ? " open" : ""}`}>
        <button className="mm-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          ×
        </button>
        <span className="eyebrow">Voyara</span>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <Link href="/plan-your-trip" onClick={() => setOpen(false)} className="btn btn--solid">
          Plan your trip
        </Link>
      </div>
    </header>
  );
}
