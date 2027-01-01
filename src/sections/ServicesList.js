import React, { useState } from "react";
import { HashLink } from "react-router-hash-link";
import { SERVICES } from "./services";

const ServicesList = () => {
  const [open, setOpen] = useState(0);
  const service = SERVICES[open];

  return (
    <section id="services" className="ob-sec">
      <div className="ob-wrap">
        <h2 className="ob-h2" style={{ margin: "0 0 56px" }}>
          Everything your device needs, <span className="ob-em">in one place.</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
            gap: "48px clamp(40px, 5vw, 72px)",
            alignItems: "start",
          }}
        >
          <div style={{ borderTop: "1px solid #ccd4f0" }}>
            {SERVICES.map((s, i) => (
              <div key={s.slug} style={{ borderBottom: "1px solid #ccd4f0" }}>
                <h3 style={{ margin: "0" }}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-expanded={i === open}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "20px",
                      padding: "26px 0",
                      border: "0",
                      background: "transparent",
                      color: "#0b0d2b",
                      cursor: "pointer",
                      textAlign: "left",
                      font: "600 clamp(26px, 2.5vw, 34px)/1.2 'Playfair Display', Georgia, serif",
                    }}
                  >
                    <span>{s.name}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: "none",
                        width: "48px",
                        height: "48px",
                        borderRadius: "50%",
                        border: "1px solid #ccd4f0",
                        boxSizing: "border-box",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: i === open ? "#060a33" : "#ffffff",
                        color: i === open ? "#ffffff" : "#0b0d2b",
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d={i === open ? "M5 12h14" : "M5 12h14M12 5v14"} />
                      </svg>
                    </span>
                  </button>
                </h3>
                {i === open && (
                  <div style={{ padding: "0 68px 30px 0" }}>
                    <p style={{ margin: "0 0 16px", color: "#454b66" }}>{s.text}</p>
                    <HashLink
                      to={`/services/${s.slug}`}
                      style={{ fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px" }}
                    >
                      {s.more}
                      <svg
                        aria-hidden="true"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </HashLink>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ position: "relative", borderRadius: "28px", overflow: "hidden" }}>
            <img
              src={`/img/${service.img}-960.webp`}
              srcSet={`/img/${service.img}-560.webp 560w, /img/${service.img}-960.webp 960w`}
              sizes="(max-width: 980px) 92vw, 620px"
              loading="lazy"
              alt={service.alt}
              style={{ display: "block", width: "100%", aspectRatio: "1000 / 1120", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                left: "20px",
                right: "20px",
                bottom: "20px",
                background: "rgba(6,10,51,.92)",
                color: "#ffffff",
                borderRadius: "18px",
                padding: "16px 18px 16px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
              }}
            >
              <span style={{ font: "600 22px/1.2 'Playfair Display', Georgia, serif" }}>{service.name}</span>
              <a className="ob-pill ob-pill--gold ob-pill--sm" href="#contact">
                Enquire
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
