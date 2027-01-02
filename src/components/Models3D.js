import React from "react";
import { Link } from "react-router-dom";
import ModelViewer from "./ModelViewer";

// Interactive 3D examples of the devices, on the home page.
const Models3D = () => {
  return (
    <section id="ob-3d" className="ob-3d">
      <div className="ob-3d-inner">
        <div className="ob-services-eyebrow">
          <span className="ob-services-eyebrow-dot"></span>
          See it in 3D
        </div>
        <div className="ob-services-header-row">
          <h2 className="ob-services-heading">
            See What Your<br />Device <em>Can Look Like.</em>
          </h2>
          <p className="ob-services-sub">
            Turn it around, zoom in and tap the numbers to learn what each part does.
            Choose “Device only” for a closer look.
          </p>
        </div>

        <div className="ob-3d-viewer">
          <ModelViewer tabs />
        </div>

        <p className="ob-3d-cta">
          <Link to="/contact" className="ob-3d-link">
            Book a consultation
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Models3D;
