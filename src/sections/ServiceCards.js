import React from "react";
import { HashLink } from "react-router-hash-link";
import { SERVICES } from "./services";

// Picture cards linking to each service. `except`: leave this one out.
const ServiceCards = ({ except }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "22px" }}>
    {SERVICES.filter((s) => s.slug !== except).map((s) => (
      <HashLink key={s.slug} to={`/services/${s.slug}`} className="ob-card">
        <img src={`/img/${s.img}-560.webp`} alt="" loading="lazy" />
        <span className="ob-card-name">
          <span>{s.name}</span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0af0" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </HashLink>
    ))}
  </div>
);

export default ServiceCards;
