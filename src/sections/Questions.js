import React, { useState } from "react";
import { WHATSAPP_LINK } from "../site";

const FAQS = [
  [
    "Can I go to the pool with my prosthetic limb?",
    "Yes, but only if you are using a waterproof prosthetic limb. Standard prosthetics are not designed for water exposure and may be damaged. Ask your prosthetist about waterproof or activity-specific options.",
  ],
  [
    "Can I drive with my prosthetic limb?",
    "Yes. Depending on which limb is affected, you may need vehicle modifications such as a hand control or pedal adaptation. Your prosthetist and a certified driving rehabilitation specialist can guide you.",
  ],
  [
    "Can I write with my prosthetic hand?",
    "It is possible, but it takes practice and depends on the type of prosthetic you have. It is much easier with a bionic or myoelectric hand, which offers finer control than a body-powered device.",
  ],
  [
    "Can I run with my prosthetic limb?",
    "Yes. Running-specific prosthetic feet, often called blades, are designed to absorb impact and return energy. Many amputees compete in athletic events using activity-specific prosthetics.",
  ],
  [
    "Can I wear any type of shoe?",
    "Generally yes, based on the heel height your prosthetist recommends. A big change in heel height can affect your alignment and gait, so you may need an adjustment when you switch between flat shoes and heels.",
  ],
];

const Questions = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="questions" className="ob-sec ob-sec--pale">
      <div
        className="ob-wrap"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
          gap: "40px clamp(40px, 6vw, 96px)",
          alignItems: "start",
        }}
      >
        <div>
          <h2 className="ob-h2">
            Living well with <span className="ob-em">a prosthetic limb.</span>
          </h2>
          <p style={{ margin: "20px 0 28px", fontSize: "18px", color: "#454b66", maxWidth: "26em" }}>
            Can’t find your question? Ask us on WhatsApp and a member of the team will reply.
          </p>
          <a className="ob-pill ob-pill--ink" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            >
              <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
              <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.3-1.3-2-1-1 .800a4 4 0 0 1-2.3-2.3l.800-1-1-2z" />
            </svg>
            Ask on WhatsApp
          </a>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {FAQS.map(([question, answer], i) => (
            <div key={question} style={{ background: "#ffffff", borderRadius: "20px" }}>
              <button
                type="button"
                onClick={() => setOpen(i === open ? -1 : i)}
                aria-expanded={i === open}
                style={{
                  display: "flex",
                  width: "100%",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "20px",
                  padding: "22px 26px",
                  border: "0",
                  background: "transparent",
                  textAlign: "left",
                  cursor: "pointer",
                  color: "#0b0d2b",
                  font: "700 18px/1.4 Manrope, system-ui, sans-serif",
                }}
              >
                <span>{question}</span>
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0a0af0"
                  strokeWidth="2.2"
                  style={{ flex: "none" }}
                >
                  <path d={i === open ? "M5 12h14" : "M5 12h14M12 5v14"} />
                </svg>
              </button>
              {i === open && <p style={{ margin: "0", padding: "0 60px 24px 26px", color: "#454b66" }}>{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Questions;
