import React from "react";

const OurPromise = ({ plain }) => (
  <section className={plain ? "ob-sec" : "ob-sec ob-sec--pale"}>
    <div className="ob-wrap">
      <p
        style={{ margin: "0", font: "600 clamp(32px, 4.2vw, 60px)/1.22 'Playfair Display', Georgia, serif", textWrap: "balance" }}
      >
        We do not recommend what is most expensive. We recommend what is <span className="ob-em">right for you.</span>
      </p>
      <dl
        style={{
          margin: "56px 0 0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: "28px 40px",
        }}
      >
        <div
          style={{
            borderTop: "2px solid #0b0d2b",
            paddingTop: "18px",
            display: "flex",
            flexDirection: "column-reverse",
            justifyContent: "flex-end",
          }}
        >
          <dt style={{ color: "#454b66" }}>Lives transformed</dt>
          <dd style={{ margin: "0", font: "600 58px/1.1 'Playfair Display', Georgia, serif" }}>300+</dd>
        </div>
        <div
          style={{
            borderTop: "2px solid #0b0d2b",
            paddingTop: "18px",
            display: "flex",
            flexDirection: "column-reverse",
            justifyContent: "flex-end",
          }}
        >
          <dt style={{ color: "#454b66" }}>Years of combined experience</dt>
          <dd style={{ margin: "0", font: "600 58px/1.1 'Playfair Display', Georgia, serif" }}>15+</dd>
        </div>
        <div
          style={{
            borderTop: "2px solid #0b0d2b",
            paddingTop: "18px",
            display: "flex",
            flexDirection: "column-reverse",
            justifyContent: "flex-end",
          }}
        >
          <dt style={{ color: "#454b66" }}>Google rating, from 7 reviews</dt>
          <dd style={{ margin: "0", font: "600 58px/1.1 'Playfair Display', Georgia, serif" }}>5.0</dd>
        </div>
      </dl>
    </div>
  </section>
);

export default OurPromise;
