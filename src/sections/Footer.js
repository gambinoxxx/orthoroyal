import React from "react";
import { HashLink } from "react-router-hash-link";
import { EMAIL, PHONE_DISPLAY, PHONE_LINK, SOCIALS, WHATSAPP_LINK } from "../site";
import { SERVICES } from "./services";

const Footer = () => (
  <>
    <footer className="ob-foot" style={{ background: "#03051f", color: "#c9d0ee", padding: "76px 24px 40px", fontSize: "16px" }}>
      <div className="ob-wrap">
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))", gap: "40px 48px" }}
        >
          <div>
            <img
              src="/img/logo-white-460.webp"
              width="210"
              height="113"
              loading="lazy"
              alt="Orthoroyal Prosthetics"
              style={{ width: "210px", height: "auto", display: "block" }}
            />
            <p style={{ margin: "22px 0 0", lineHeight: "1.7" }}>
              Prosthetic and orthotic care in Lagos. Fit for royalty, made for you.
            </p>
          </div>
          <nav aria-label="Services" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <p style={{ margin: "0 0 8px", fontWeight: "700", color: "#ecd268" }}>Services</p>
            {SERVICES.map(({ slug, name }) => (
              <HashLink
                key={slug}
                className="ob-nav"
                to={`/services/${slug}`}
                style={{ color: "#c9d0ee", textDecoration: "none", padding: "7px 0" }}
              >
                {name}
              </HashLink>
            ))}
          </nav>
          <nav aria-label="Social" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <p style={{ margin: "0 0 8px", fontWeight: "700", color: "#ecd268" }}>Follow us</p>
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                className="ob-nav"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#c9d0ee", textDecoration: "none", padding: "7px 0" }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div style={{ lineHeight: "1.7" }}>
            <p style={{ margin: "0 0 14px", fontWeight: "700", color: "#ecd268" }}>Visit or call</p>
            <p style={{ margin: "0 0 10px" }}>9 Ibiteye Street, off Adeshiyan Street, Odi-Olowo, Lagos</p>
            <a className="ob-nav" href={PHONE_LINK} style={{ color: "#ffffff", display: "block", padding: "5px 0" }}>
              {PHONE_DISPLAY}
            </a>
            <a className="ob-nav" href={`mailto:${EMAIL}`} style={{ color: "#ffffff", display: "block", padding: "5px 0" }}>
              {EMAIL}
            </a>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid #26307f",
            marginTop: "52px",
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 32px",
            fontSize: "15px",
          }}
        >
          <span>© {new Date().getFullYear()} Orthoroyal Prosthetics Ltd</span>
          <span>
            Website built & grown by{" "}
            <a
              className="ob-nav"
              href="https://www.growlinkz.com/?utm_source=orthoroyal.com.ng&utm_medium=footer&utm_campaign=credit"
              style={{ color: "#ffffff", fontWeight: "700" }}
            >
              Growlinkz
            </a>
          </span>
        </div>
      </div>
    </footer>
    <div
      className="ob-float"
      style={{
        position: "fixed",
        right: "26px",
        bottom: "26px",
        zIndex: "15",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <a
        href={PHONE_LINK}
        aria-label="Call Orthoroyal"
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#0a0af0",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(3,5,31,.35)",
        }}
      >
        <svg
          aria-hidden="true"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        >
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
        <span className="ob-only">Call</span>
      </a>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#25d366",
          color: "#03051f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(3,5,31,.35)",
        }}
      >
        <svg
          aria-hidden="true"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        >
          <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
          <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.3-1.3-2-1-1 .800a4 4 0 0 1-2.3-2.3l.800-1-1-2z" />
        </svg>
        <span className="ob-only">WhatsApp</span>
      </a>
    </div>
  </>
);

export default Footer;
