import React from "react";

// Shown while a page's code loads.
const Preloader = () => (
  <div className="ob-loading" role="status" aria-label="Orthoroyal is loading">
    <div className="ob-loading-ring">
      <svg className="ob-load" aria-hidden="true" width="220" height="220" viewBox="0 0 220 220" fill="none">
        <circle cx="110" cy="110" r="106" stroke="#26307f" strokeWidth="3" />
        <path d="M110 4a106 106 0 0 1 106 106" stroke="#d9bc45" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <img src="/img/logo-white-460.webp" alt="Orthoroyal Prosthetics" width="160" height="86" />
    </div>
  </div>
);

export default Preloader;
