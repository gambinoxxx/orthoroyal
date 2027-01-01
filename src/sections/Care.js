import React from "react";

const Care = () => (
  <section className="ob-sec">
    <div
      className="ob-wrap"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
        gap: "64px clamp(40px, 6vw, 96px)",
        alignItems: "center",
      }}
    >
      <div style={{ position: "relative", padding: "0 13% 90px 0" }}>
        <img
          src="/img/portrait-960.webp"
          srcSet="/img/portrait-560.webp 560w, /img/portrait-960.webp 960w"
          sizes="(max-width: 980px) 90vw, 560px"
          loading="lazy"
          alt="A man in a white T-shirt looking ahead"
          style={{ display: "block", width: "100%", aspectRatio: "5 / 6", objectFit: "cover", borderRadius: "28px" }}
        />
        <img
          src="/img/arm-hand-960.webp"
          srcSet="/img/arm-hand-560.webp 560w, /img/arm-hand-960.webp 960w"
          sizes="(max-width: 980px) 90vw, 560px"
          loading="lazy"
          alt="A prosthetic hand in carbon and blue"
          style={{
            position: "absolute",
            right: "0",
            bottom: "0",
            width: "52%",
            aspectRatio: "1 / 1.05",
            objectFit: "cover",
            borderRadius: "28px",
            border: "10px solid #ffffff",
            boxSizing: "border-box",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "24px",
            bottom: "40px",
            width: "148px",
            height: "148px",
            borderRadius: "50%",
            background: "#060a33",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            className="ob-spin"
            aria-hidden="true"
            width="148"
            height="148"
            viewBox="0 0 148 148"
            style={{ position: "absolute", inset: "0" }}
          >
            <defs>
              <path id="seal" d="M74 74m-54 0a54 54 0 1 1 108 0a54 54 0 1 1 -108 0" />
            </defs>
            <text fill="#ecd268" style={{ font: "700 12.5px Manrope, system-ui, sans-serif", letterSpacing: "2.6px" }}>
              <textPath href="#seal">ORTHOROYAL · FIT FOR ROYALTY ·</textPath>
            </text>
          </svg>
          <img src="/img/mark-white-220.webp" alt="" style={{ width: "58px", height: "auto" }} />
        </div>
      </div>
      <div>
        <h2 className="ob-h2">
          Care built around <span className="ob-em">one person: you.</span>
        </h2>
        <p style={{ margin: "24px 0 34px", fontSize: "18px", color: "#454b66" }}>
          Orthoroyal was founded in Lagos in 2024 to make world-class prosthetic and orthotic care accessible to every African who
          needs it. One team looks after you, from your first question to the day you stop thinking about the device at all.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
            gap: "26px 32px",
            marginBottom: "38px",
          }}
        >
          <div style={{ borderTop: "1px solid #ccd4f0", paddingTop: "18px" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "800" }}>Artificial limbs</h3>
            <p style={{ margin: "0", color: "#454b66" }}>Legs, arms and hands made from your own measurements.</p>
          </div>
          <div style={{ borderTop: "1px solid #ccd4f0", paddingTop: "18px" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "800" }}>Orthotic support</h3>
            <p style={{ margin: "0", color: "#454b66" }}>Braces that steady and protect the limb you have.</p>
          </div>
          <div style={{ borderTop: "1px solid #ccd4f0", paddingTop: "18px" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "800" }}>Repairs and upgrades</h3>
            <p style={{ margin: "0", color: "#454b66" }}>Adjustments, new parts and priority repairs.</p>
          </div>
          <div style={{ borderTop: "1px solid #ccd4f0", paddingTop: "18px" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: "800" }}>Rehabilitation</h3>
            <p style={{ margin: "0", color: "#454b66" }}>Training and therapy until you move with confidence.</p>
          </div>
        </div>
        <a className="ob-pill ob-pill--ink" href="#contact">
          Book a consultation
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ecd268" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  </section>
);

export default Care;
