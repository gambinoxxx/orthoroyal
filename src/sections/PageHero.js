import React from "react";

// Dark opening of every page except the home page. `children` sits beside the text.
const PageHero = ({ label, title: [first, second], lead, buttons, children }) => (
  <section style={{ background: "#060a33", color: "#ffffff", padding: "150px 24px clamp(64px, 7vw, 104px)" }}>
    <div
      className="ob-wrap"
      style={
        children
          ? {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              gap: "48px clamp(40px, 5vw, 80px)",
              alignItems: "center",
            }
          : undefined
      }
    >
      <div>
        <p className="ob-label">
          <span aria-hidden="true"></span>
          {label}
        </p>
        <h1 className="ob-h1">
          {first}
          <br />
          <span className="ob-em ob-em--gold">{second}</span>
        </h1>
        <p style={{ margin: "26px 0 0", fontSize: "20px", maxWidth: "29em", color: "#e6eaff" }}>{lead}</p>
        {buttons && <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "36px" }}>{buttons}</div>}
      </div>
      {children && <div style={{ minWidth: "0" }}>{children}</div>}
    </div>
  </section>
);

export default PageHero;
