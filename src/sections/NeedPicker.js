import React, { useState } from "react";
import { HashLink } from "react-router-hash-link";
import { SERVICES } from "./services";

const NeedPicker = () => {
  const [picked, setPicked] = useState(0);
  const service = SERVICES[picked];

  return (
    <div style={{ padding: "0 24px", background: "#ffffff" }}>
      <div
        className="ob-wrap"
        style={{
          position: "relative",
          zIndex: "2",
          marginTop: "-72px",
          background: "#ffffff",
          borderRadius: "26px",
          boxShadow: "0 24px 60px rgba(6,10,51,.18)",
          padding: "26px 28px",
          boxSizing: "border-box",
        }}
      >
        <div role="group" aria-label="What do you need?" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {SERVICES.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={i === picked}
              style={{
                minHeight: "50px",
                padding: "0 22px",
                borderRadius: "999px",
                border: "0",
                font: "700 16px Manrope, system-ui, sans-serif",
                cursor: "pointer",
                background: i === picked ? "#060a33" : "#e8edfd",
                color: i === picked ? "#ffffff" : "#0b0d2b",
              }}
            >
              {s.need}
            </button>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "18px 40px",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "22px",
          }}
        >
          <p aria-live="polite" style={{ margin: "0", fontSize: "19px", flex: "1 1 380px" }}>
            <strong style={{ font: "600 26px/1.3 'Playfair Display', Georgia, serif", display: "block" }}>{service.name}</strong>
            <span style={{ color: "#454b66" }}>{service.text}</span>
          </p>
          <HashLink className="ob-pill ob-pill--ink" to={`/services/${service.slug}`}>
            Show me this service
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ecd268" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </HashLink>
        </div>
      </div>
    </div>
  );
};

export default NeedPicker;
