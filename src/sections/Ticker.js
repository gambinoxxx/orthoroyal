import React from "react";

const WORDS = ["Prosthetic legs", "Prosthetic arms", "Bionic hands", "Knee braces", "Gait training", "Repairs", "Fittings"];
const STAR = "M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z";

const Ticker = () => (
  <div aria-hidden="true" className="ob-ticker">
    <div className="ob-run">
      {[0, 1, 2, 3].map((n) =>
        WORDS.map((word) => (
          <span key={word + n} className="ob-ticker-item">
            {word}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#0b0d2b">
              <path d={STAR} />
            </svg>
          </span>
        )),
      )}
    </div>
  </div>
);

export default Ticker;
