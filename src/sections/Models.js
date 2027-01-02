import React from "react";
import ModelViewer from "./ModelViewer";

const Models = () => (
  <section id="models" className="ob-sec ob-sec--ink">
    <div className="ob-wrap">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px 64px",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "44px",
        }}
      >
        <h2 className="ob-h2">
          See it on a person, <span className="ob-em ob-em--gold">in 3D.</span>
        </h2>
        <p style={{ margin: "0", maxWidth: "25em", color: "#c9d0ee", fontSize: "18px" }}>
          Spin it, zoom in and tap the points to learn what each part does. Switch to “Device only” for a closer look.
        </p>
      </div>
      <ModelViewer model="below" tabs />
    </div>
  </section>
);

export default Models;
