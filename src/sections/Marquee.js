import React from "react";

const Star = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="#d9bc45">
    <path d="M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z" />
  </svg>
);

const Marquee = () => (
  <div aria-hidden="true" className="ob-marquee">
    <div className="ob-run">
      {[0, 1, 2, 3].map((n) => (
        <span key={n} className="ob-marquee-item">
          <span>Fit for royalty.</span>
          <Star />
          <span className="ob-outline">Made for you.</span>
          <Star />
          <span className="ob-em">Beyond limits.</span>
          <Star />
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
