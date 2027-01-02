import React from "react";
import { HashLink } from "react-router-hash-link";

// Portrait photo of the founder, about 960 x 1200, e.g. "/img/founder.webp". The logo shows until one is added.
const PHOTO = null;

const Founder = () => (
  <section id="about" className="ob-sec ob-sec--pale">
    <div
      className="ob-wrap"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
        gap: "60px clamp(40px, 7vw, 110px)",
        alignItems: "center",
      }}
    >
      <div style={{ position: "relative", maxWidth: "480px", width: "100%", padding: "14px 14px 0 0", boxSizing: "border-box" }}>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "0",
            right: "0",
            width: "95%",
            height: "92%",
            border: "1.5px solid #a88a1c",
            borderRadius: "260px 260px 24px 24px",
            boxSizing: "border-box",
          }}
        ></div>
        <div className="ob-arch">
          {PHOTO ? (
            <img src={PHOTO} alt="Wemimo Muyiwa" loading="lazy" />
          ) : (
            <img src="/img/mark-white-220.webp" alt="" loading="lazy" className="ob-arch-mark" />
          )}
        </div>
        <div
          style={{
            position: "absolute",
            right: "0",
            bottom: "-22px",
            background: "#060a33",
            color: "#ffffff",
            borderRadius: "18px",
            padding: "16px 24px",
          }}
        >
          <span style={{ display: "block", font: "600 22px/1.3 'Playfair Display', Georgia, serif" }}>Wemimo Muyiwa</span>
          <span style={{ fontSize: "15px", color: "#ecd268", fontWeight: "600" }}>Co-Founder and Clinical Director</span>
        </div>
      </div>
      <div>
        <h2 className="ob-h2">
          World-class care, <span className="ob-em">made in Lagos.</span>
        </h2>
        <p style={{ margin: "24px 0 18px", fontSize: "18px", color: "#454b66" }}>
          Wemimo Muyiwa is a prosthetist with over 15 years in clinical practice and healthcare leadership. He co-founded
          Orthoroyal to close the gap in prosthetic care across West Africa.
        </p>
        <p style={{ margin: "0 0 34px", fontSize: "18px", color: "#454b66" }}>
          His team of prosthetists, orthotists and rehabilitation specialists treats every patient with compassion, and holds
          itself to the highest standards of care.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
          <a className="ob-pill ob-pill--ink" href="#contact">
            Meet us in person
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ecd268" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <HashLink className="ob-pill ob-pill--dark" to="/services">
            Our services
          </HashLink>
        </div>
      </div>
    </div>
  </section>
);

export default Founder;
