import React from "react";

const allClients = [
  "/img/partner-ottobock-280.webp",
  "/img/partner-prosteel-280.webp",
  "/img/partner-wonderful-280.webp",
  "/img/partner-proted-280.webp",
];

/* Split into two rows for the dual marquee */
const rowOne = allClients.slice(0, 10);
const rowTwo = allClients.slice(9);

const MarqueeRow = ({ images, direction = "left", speed = 35 }) => {
  /* Duplicate for seamless infinite loop */
  const track = [...images, ...images];

  return (
    <div
      className="ob-clients-row"
      style={{ '--ob-marquee-speed': `${speed}s` }}
      aria-hidden="true"
    >
      <div className={`ob-clients-track ob-clients-track--${direction}`}>
        {track.map((src, i) => (
          <div className="ob-clients-logo" key={i}>
            <img src={src} loading="lazy" alt={`Client partner ${(i % images.length) + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

const ClientList = () => {
  return (
    <section id="ob-clients" className="ob-clients">

      {/* ── HEADER ── */}
      <div className="ob-clients-header">
        <div className="ob-clients-eyebrow">
          <span className="ob-clients-eyebrow-dot"></span>
          Trusted Partners
        </div>
        <h2 className="ob-clients-heading">
          Organisations That <em>Trust Us</em>
        </h2>
        <p className="ob-clients-sub">
          We are proud to work alongside leading healthcare providers,
          NGOs, and institutions across Africa.
        </p>
      </div>

      {/* ── MARQUEE WRAPPER ── */}
      <div className="ob-clients-stage">

        {/* Edge fade masks */}
        <div className="ob-clients-fade ob-clients-fade--left" aria-hidden="true"></div>
        <div className="ob-clients-fade ob-clients-fade--right" aria-hidden="true"></div>

        {/* Row 1 — scrolls left */}
        <MarqueeRow images={rowOne} direction="left" speed={40} />

        {/* Row 2 — scrolls right */}
        <MarqueeRow images={rowTwo} direction="right" speed={34} />

      </div>

      {/* Count strip */}
      <div className="ob-clients-count">
        <div className="ob-clients-count-item">
          <span className="ob-clients-count-num">4<em>+</em></span>
          <span className="ob-clients-count-label">Partner Organisations</span>
        </div>
        <div className="ob-clients-count-divider"></div>
        <div className="ob-clients-count-item">
          <span className="ob-clients-count-num">6<em>+</em></span>
          <span className="ob-clients-count-label">Years of Partnerships</span>
        </div>
        <div className="ob-clients-count-divider"></div>
        <div className="ob-clients-count-item">
          <span className="ob-clients-count-num">100<em>%</em></span>
          <span className="ob-clients-count-label">Client Retention</span>
        </div>
      </div>

    </section>
  );
};

export default ClientList;
