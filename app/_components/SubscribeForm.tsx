"use client";

import { useState } from "react";

export default function SubscribeForm() {
  const [done, setDone] = useState(false);
  return (
    <form
      className="subscribe"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      {done ? (
        <span style={{ padding: "12px 0", fontSize: ".9rem", color: "var(--gold)" }}>
          Thank you — you're on the list.
        </span>
      ) : (
        <>
          <input type="email" required placeholder="Your email address" aria-label="Email address" />
          <button type="submit">Submit</button>
        </>
      )}
    </form>
  );
}
