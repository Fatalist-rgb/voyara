"use client";

import { useState } from "react";

export default function PlanForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="form-card">
        <div className="form-ok">
          Thank you — your request is on its way. One of our advisors will reach out within
          two business days to begin designing your journey.
        </div>
        <p className="muted" style={{ fontSize: ".92rem" }}>
          In the meantime, keep dreaming. The best journeys always start with a single idea.
        </p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="fn">First name</label>
          <input id="fn" name="fn" required placeholder="Jane" />
        </div>
        <div className="field">
          <label htmlFor="ln">Last name</label>
          <input id="ln" name="ln" required placeholder="Doe" />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="em">Email</label>
          <input id="em" name="em" type="email" required placeholder="jane@email.com" />
        </div>
        <div className="field">
          <label htmlFor="ph">Phone</label>
          <input id="ph" name="ph" type="tel" placeholder="+1 (555) 000-0000" />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="dest">Where to?</label>
          <input id="dest" name="dest" placeholder="Italy, the Maldives, somewhere new…" />
        </div>
        <div className="field">
          <label htmlFor="when">Approximate dates</label>
          <input id="when" name="when" placeholder="Spring 2026" />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="who">Travelers</label>
          <select id="who" name="who" defaultValue="">
            <option value="" disabled>Select…</option>
            <option>Just the two of us</option>
            <option>Family</option>
            <option>Solo</option>
            <option>Group of friends</option>
            <option>Special occasion party</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="budget">Budget per person</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="" disabled>Select…</option>
            <option>$5k – $10k</option>
            <option>$10k – $20k</option>
            <option>$20k – $40k</option>
            <option>$40k +</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="msg">Tell us about your dream trip</label>
        <textarea id="msg" name="msg" placeholder="What are you hoping to experience? Anything we should know?" />
      </div>
      <button type="submit" className="btn btn--solid" style={{ width: "100%", justifyContent: "center" }}>
        Send my request
      </button>
      <p className="form-note">
        We respond to every enquiry personally. Your details are kept private and never shared.
      </p>
    </form>
  );
}
