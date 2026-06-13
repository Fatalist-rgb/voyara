import Link from "next/link";
import { footer, BRAND } from "../_lib/content";
import SubscribeForm from "./SubscribeForm";

const Ig = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
);
const Fb = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V7c0-.8.2-1.2 1.3-1.2H17V3h-2.5C11.7 3 11 4.6 11 6.6V8.5H9V11h2v9h3v-9h2.2l.4-2.5H14z"/></svg>
);
const In = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0zM3.5 8.5h3v12h-3v-12zm5 0h2.9v1.6h.04c.4-.74 1.38-1.6 2.96-1.6 3.16 0 3.74 2 3.74 4.7v7.3h-3v-6.5c0-1.55-.03-3.55-2.2-3.55-2.2 0-2.54 1.7-2.54 3.44v6.6h-3v-12z"/></svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__col">
            <Link href="/" className="brand">{BRAND}</Link>
            <p className="brand-tag">{footer.tag}</p>
            <div className="socials">
              <a href="#" aria-label="Instagram"><Ig /></a>
              <a href="#" aria-label="Facebook"><Fb /></a>
              <a href="#" aria-label="LinkedIn"><In /></a>
            </div>
            <ul className="licenses">
              <li style={{ letterSpacing: ".2em", textTransform: "uppercase", marginBottom: 9, color: "rgba(255,255,255,.4)" }}>Licenses</li>
              {footer.licenses.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>

          <div className="footer__col">
            <h5>Explore</h5>
            <ul>
              {footer.explore.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
              <li><Link href="/plan-your-trip">Plan your trip</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h5>Travel Journal</h5>
            <ul>
              {footer.journal.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h5>Subscribe</h5>
            <p style={{ fontSize: ".9rem", marginBottom: 16, color: "rgba(255,255,255,.7)" }}>
              Travel inspiration and quiet luxury, straight to your inbox.
            </p>
            <SubscribeForm />
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {BRAND} 2026. All rights reserved.</span>
          <div className="footer__legal">
            {footer.legal.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>
          <span className="cred">Designed &amp; built with passion by <a href="#">Paliy</a></span>
        </div>
      </div>
    </footer>
  );
}
