import React, { useEffect, useState } from "react";
import { HashLink } from "react-router-hash-link";
import { WHATSAPP_LINK } from "../site";

const LINKS = [
  ["/services", "Services"],
  ["/#models", "See it in 3D"],
  ["/#steps", "How it works"],
  ["/about", "About"],
  ["/#questions", "Questions"],
  ["/contact", "Contact"],
];

// `book`: where "Book a consultation" goes. Pages without the contact section pass "/contact".
const Header = ({ book = "#contact" }) => {
  const [menu, setMenu] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: stuck ? "fixed" : "absolute",
        top: "0",
        left: "0",
        right: "0",
        zIndex: "20",
        color: "#ffffff",
        background: stuck || menu ? "#060a33" : "transparent",
      }}
    >
      <div
        className="ob-wrap"
        style={{ padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}
      >
        <HashLink to="/" aria-label="Orthoroyal home" style={{ lineHeight: "0" }}>
          <img
            src="/img/logo-white-460.webp"
            width="138"
            height="74"
            alt="Orthoroyal Prosthetics"
            style={{ height: "74px", width: "auto", display: "block" }}
          />
        </HashLink>
        <nav className="ob-wide" aria-label="Main" style={{ display: "flex", gap: "30px" }}>
          {LINKS.map(([to, text]) => (
            <HashLink
              key={to}
              to={to}
              className="ob-nav"
              style={{ color: "#ffffff", textDecoration: "none", padding: "12px 0", fontWeight: "600", fontSize: "15px" }}
            >
              {text}
            </HashLink>
          ))}
        </nav>
        <div className="ob-wide" style={{ display: "flex", gap: "10px" }}>
          <a className="ob-pill ob-pill--line ob-pill--sm" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            >
              <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
              <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.3-1.3-2-1-1 .800a4 4 0 0 1-2.3-2.3l.800-1-1-2z" />
            </svg>
            WhatsApp us
          </a>
          <a className="ob-pill ob-pill--gold ob-pill--sm" href={book}>
            Book a consultation
          </a>
        </div>
        <button
          className="ob-only"
          type="button"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          style={{
            minHeight: "48px",
            alignItems: "center",
            padding: "0 22px",
            borderRadius: "999px",
            border: "1px solid #6d78c9",
            background: "transparent",
            color: "#ffffff",
            font: "700 16px Manrope, system-ui, sans-serif",
            cursor: "pointer",
          }}
        >
          Menu
        </button>
      </div>
      {menu && (
        <nav
          className="ob-only"
          aria-label="Phone menu"
          style={{ flexDirection: "column", padding: "0 24px 18px", background: "#060a33" }}
        >
          {LINKS.map(([to, text]) => (
            <HashLink
              key={to}
              to={to}
              onClick={() => setMenu(false)}
              style={{
                color: "#ffffff",
                textDecoration: "none",
                padding: "15px 0",
                borderTop: "1px solid #26307f",
                fontSize: "19px",
                fontWeight: "600",
              }}
            >
              {text}
            </HashLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
