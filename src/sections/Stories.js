import React, { useState } from "react";

const STORIES = [
  {
    name: "Michael Okafor",
    role: "Factory Supervisor, Lagos",
    lead: "Today, I can work, cook, and even play with my children again.",
    rest: "I lost my right arm in an industrial accident at the factory where I worked. For two years, I struggled with basic daily tasks and thought my independence was gone forever. A colleague referred me to Orthoroyal, and from the first consultation, I felt hope. The team designed a prosthetic that feels like part of me.",
  },
  {
    name: "Grace Ogunwale",
    role: "Retired Teacher, Ibadan",
    lead: "I am now back to visiting my grandchildren.",
    rest: "As a diabetic patient, I faced the amputation of my left foot after complications. I was terrified of being confined to a wheelchair. My doctor recommended Orthoroyal, and the experience transformed my outlook. The brilliant prosthetist took time to understand my lifestyle and created a solution that lets me walk comfortably.",
  },
  {
    name: "David Adeyemi",
    role: "Entrepreneur, Abuja",
    lead: "My first prosthetic that actually feels natural.",
    rest: "I was born with a limb difference and had tried several prosthetic solutions that never felt right. At 25, I visited Orthoroyal hoping for one last attempt. The rehabilitation team taught me how to move with confidence, and now I have started the small business I always dreamed of.",
  },
  {
    name: "Adebola Olajide",
    role: "Secondary School Teacher, Abeokuta",
    lead: "I am back doing what I love.",
    rest: "After a motorcycle accident claimed my leg, I thought my teaching career was over. The compassionate team walked with me through every step from fitting to rehabilitation. Their advanced prosthetic component allows me to stand and move around my classroom all day.",
  },
];

const Stories = () => {
  const [open, setOpen] = useState(0);
  const story = STORIES[open];

  return (
    <section className="ob-sec">
      <div className="ob-wrap">
        <h2 className="ob-h2" style={{ margin: "0 0 48px" }}>
          In our patients’ <span className="ob-em">own words.</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "40px clamp(32px, 5vw, 80px)",
            alignItems: "start",
          }}
        >
          <div role="group" aria-label="Choose a story" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {STORIES.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setOpen(i)}
                aria-pressed={i === open}
                style={{
                  textAlign: "left",
                  border: "1px solid #ccd4f0",
                  borderRadius: "18px",
                  padding: "18px 22px",
                  cursor: "pointer",
                  fontFamily: "Manrope, system-ui, sans-serif",
                  background: i === open ? "#060a33" : "#ffffff",
                  color: i === open ? "#ffffff" : "#0b0d2b",
                }}
              >
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>{t.name}</span>
                <span style={{ display: "block", fontSize: "15px", marginTop: "2px" }}>{t.role}</span>
              </button>
            ))}
          </div>
          <figure aria-live="polite" style={{ margin: "0" }}>
            <blockquote
              style={{
                margin: "0",
                font: "600 clamp(28px, 2.9vw, 42px)/1.28 'Playfair Display', Georgia, serif",
                fontStyle: "italic",
              }}
            >
              “{story.lead}”
            </blockquote>
            <p style={{ margin: "26px 0 0", fontSize: "18px", color: "#454b66" }}>{story.rest}</p>
            <figcaption style={{ marginTop: "22px", fontWeight: "800", color: "#0a0af0" }}>
              {story.name}, {story.role}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Stories;
