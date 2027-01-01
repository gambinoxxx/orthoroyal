import React from "react";

const Steps = () => (
  <section
    id="steps"
    style={{
      position: "relative",
      background: "#060a33",
      color: "#ffffff",
      padding: "clamp(72px, 8.5vw, 124px) 24px",
      overflow: "hidden",
    }}
  >
    <img
      src="/img/devices-1600.webp"
      srcSet="/img/devices-900.webp 900w, /img/devices-1600.webp 1600w"
      sizes="100vw"
      loading="lazy"
      alt=""
      style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }}
    />
    <div
      style={{
        position: "absolute",
        inset: "0",
        background: "linear-gradient(180deg, rgba(6,10,51,.9) 0%, rgba(6,10,51,.35) 45%, rgba(6,10,51,.6) 100%)",
      }}
    ></div>
    <div className="ob-wrap" style={{ position: "relative" }}>
      <h2 className="ob-h2">
        From your first visit <span className="ob-em ob-em--gold">to your first steps.</span>
      </h2>
      <ol
        style={{
          listStyle: "none",
          margin: "clamp(40px, 26vw, 370px) 0 0",
          padding: "0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
          gap: "18px",
        }}
      >
        <li style={{ border: "1px solid #36429f", background: "rgba(6,10,51,.82)", borderRadius: "22px", padding: "30px 28px" }}>
          <span style={{ font: "600 42px/1 'Playfair Display', Georgia, serif", color: "#ecd268" }}>1</span>
          <h3 style={{ margin: "18px 0 8px", fontSize: "20px", fontWeight: "800" }}>We listen</h3>
          <p style={{ margin: "0", color: "#c9d0ee" }}>A prosthetist studies your body, your routine and your goals.</p>
        </li>
        <li style={{ border: "1px solid #36429f", background: "rgba(6,10,51,.82)", borderRadius: "22px", padding: "30px 28px" }}>
          <span style={{ font: "600 42px/1 'Playfair Display', Georgia, serif", color: "#ecd268" }}>2</span>
          <h3 style={{ margin: "18px 0 8px", fontSize: "20px", fontWeight: "800" }}>We choose together</h3>
          <p style={{ margin: "0", color: "#c9d0ee" }}>You see the options and we explain what suits you.</p>
        </li>
        <li style={{ border: "1px solid #36429f", background: "rgba(6,10,51,.82)", borderRadius: "22px", padding: "30px 28px" }}>
          <span style={{ font: "600 42px/1 'Playfair Display', Georgia, serif", color: "#ecd268" }}>3</span>
          <h3 style={{ margin: "18px 0 8px", fontSize: "20px", fontWeight: "800" }}>We fit and train</h3>
          <p style={{ margin: "0", color: "#c9d0ee" }}>Your device is fitted, then we help you walk, grip and trust it.</p>
        </li>
        <li style={{ border: "1px solid #36429f", background: "rgba(6,10,51,.82)", borderRadius: "22px", padding: "30px 28px" }}>
          <span style={{ font: "600 42px/1 'Playfair Display', Georgia, serif", color: "#ecd268" }}>4</span>
          <h3 style={{ margin: "18px 0 8px", fontSize: "20px", fontWeight: "800" }}>We stay with you</h3>
          <p style={{ margin: "0", color: "#c9d0ee" }}>Servicing, adjustments and repairs for as long as you wear it.</p>
        </li>
      </ol>
    </div>
  </section>
);

export default Steps;
