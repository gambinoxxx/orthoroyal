import React, { useEffect, useRef, useState } from "react";

const LINES = [
  "Artificial limbs shaped to your body, so you can get back to the life you love.",
  "Hands and arms that help you hold, work and create again.",
  "Knees and feet that keep pace with your day.",
];

const Hero = () => {
  const [slide, setSlide] = useState(0);
  const held = useRef(false); // a visitor picked a slide, so stop moving on by itself

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!calm.matches && !held.current) setSlide((s) => (s + 1) % LINES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="ob-hero"
      aria-label="Welcome"
      style={{
        position: "relative",
        minHeight: "900px",
        boxSizing: "border-box",
        background: "#060a33",
        color: "#ffffff",
        padding: "190px 24px 150px",
        overflow: "hidden",
      }}
    >
      <div
        className="ob-slide"
        aria-hidden={slide !== 0}
        style={{ position: "absolute", inset: "0", transition: "opacity 1.2s", opacity: slide === 0 ? 1 : 0 }}
      >
        <img
          src="/img/person-1-1920.webp"
          srcSet="/img/person-1-1100.webp 1100w, /img/person-1-1920.webp 1920w"
          sizes="(max-width: 980px) 942px, 100vw"
          fetchPriority="high"
          alt="A man standing in a studio wearing a below-knee prosthetic leg"
          style={{ "--m": "88%", width: "100%", height: "100%", objectFit: "cover", objectPosition: "72% 50%", display: "block" }}
        />
      </div>
      <div
        className="ob-slide"
        aria-hidden={slide !== 1}
        style={{ position: "absolute", inset: "0", transition: "opacity 1.2s", opacity: slide === 1 ? 1 : 0 }}
      >
        <img
          src="/img/person-2-1920.webp"
          srcSet="/img/person-2-1100.webp 1100w, /img/person-2-1920.webp 1920w"
          sizes="(max-width: 980px) 942px, 100vw"
          loading="lazy"
          alt="A woman raising her prosthetic hand"
          style={{
            "--m": "100%",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "78% 50%",
            display: "block",
          }}
        />
      </div>
      <div
        className="ob-slide"
        aria-hidden={slide !== 2}
        style={{ position: "absolute", inset: "0", transition: "opacity 1.2s", opacity: slide === 2 ? 1 : 0 }}
      >
        <img
          src="/img/person-3-1920.webp"
          srcSet="/img/person-3-1100.webp 1100w, /img/person-3-1920.webp 1920w"
          sizes="(max-width: 980px) 942px, 100vw"
          loading="lazy"
          alt="A man standing on an above-knee prosthetic leg"
          style={{ "--m": "88%", width: "100%", height: "100%", objectFit: "cover", objectPosition: "76% 50%", display: "block" }}
        />
      </div>
      <div
        className="ob-shade"
        style={{
          position: "absolute",
          inset: "0",
          background:
            "linear-gradient(90deg, rgba(6,10,51,.94) 0%, rgba(6,10,51,.78) 38%, rgba(6,10,51,0) 66%), linear-gradient(0deg, rgba(6,10,51,.7), rgba(6,10,51,0) 32%)",
        }}
      ></div>
      <div className="ob-wrap" style={{ position: "relative" }}>
        <p
          style={{
            margin: "0",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            border: "1px solid #6d78c9",
            borderRadius: "999px",
            padding: "9px 18px",
            fontSize: "15px",
            fontWeight: "600",
            color: "#ecd268",
          }}
        >
          <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#d9bc45" }}></span>
          Artificial limbs and braces in Lagos
        </p>
        <h1
          style={{
            margin: "30px 0 0",
            font: "600 clamp(50px, 7.4vw, 108px)/1.0 'Playfair Display', Georgia, serif",
            letterSpacing: "-0.015em",
          }}
        >
          Fit for royalty.
          <br />
          <span className="ob-em ob-em--gold">Made for you.</span>
        </h1>
        <p
          aria-live="off"
          style={{
            margin: "30px 0 0",
            fontSize: "20px",
            lineHeight: "1.6",
            maxWidth: "27em",
            minHeight: "64px",
            color: "#e6eaff",
          }}
        >
          {LINES[slide]}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "34px" }}>
          <a className="ob-pill ob-pill--white" href="#contact">
            Book a consultation
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a className="ob-pill ob-pill--gold" href="#models">
            See it in 3D
          </a>
        </div>
      </div>
      <div className="ob-idx" style={{ position: "absolute", left: "0", right: "0", bottom: "112px" }}>
        <div
          className="ob-wrap"
          style={{ padding: "0 24px", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "20px" }}
        >
          <span style={{ font: "600 26px/1 'Playfair Display', Georgia, serif" }}>
            <span style={{ color: "#ecd268" }}>{slide + 1}</span> / 3
          </span>
          {LINES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                held.current = true;
                setSlide(i);
              }}
              aria-label={`Show slide ${i + 1}`}
              aria-pressed={i === slide}
              style={{
                width: "48px",
                height: "44px",
                padding: "20px 0",
                border: "0",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              <span
                style={{ display: "block", height: "4px", borderRadius: "2px", background: i === slide ? "#ecd268" : "#8d96cf" }}
              ></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
