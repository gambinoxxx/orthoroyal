import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PHONE_DISPLAY, PHONE_LINK } from "../site";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact Us" },
];

const InnerHeader = () => {
  const { pathname } = useLocation();
  const current = `/${pathname.split("/")[1]}`;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", menuOpen);
    return () => document.body.classList.remove("mobile-nav-active");
  }, [menuOpen]);

  const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });

  return (
    <header id="header" className="header fixed-top">
      <div className="container-fluid container-xl d-flex align-items-center justify-content-between">
        <Link to="/" className="logo" onClick={toTop}>
          <img src="/img/logo-inverse.webp" alt="Orthoroyal Prosthetics" width="101" height="56" />
        </Link>

        <div className="header-actions">
          <nav id="navbar" className="navbar" aria-label="Main">
            <ul onClick={() => setMenuOpen(false)}>
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className={current === to ? "active" : ""}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <a href={PHONE_LINK} className="header-call" aria-label={`Call us on ${PHONE_DISPLAY}`}>
            <i className="bi bi-telephone"></i>
            <span className="header-call-text">{PHONE_DISPLAY}</span>
          </a>

          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="navbar"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <i className={`bi ${menuOpen ? "bi-x" : "bi-list"}`}></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default InnerHeader;
