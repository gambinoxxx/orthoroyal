import React from "react";
import Header from "../sections/Header";
import PageHero from "../sections/PageHero";
import Care from "../sections/Care";
import Founder from "../sections/Founder";
import OurPromise from "../sections/OurPromise";
import ContactSection from "../sections/ContactSection";
import Footer from "../sections/Footer";

const VALUES = [
  [
    "Our vision",
    "To be the foremost and most trusted prosthetics and orthotics clinic in Africa, bringing quality, accessible rehabilitation to every person living with a disability or health challenge.",
  ],
  [
    "Our mission",
    "To support people living with health challenges and disabilities across Africa, and to speak up for the rights and dignity of everyone living with a disability.",
  ],
  [
    "Our values",
    "Compassion, clinical excellence and commitment to our patients. We respect every person’s journey and hold ourselves to the highest standards of care.",
  ],
];

const About = () => (
  <>
    <Header />
    <main id="main">
      <PageHero
        label="About us"
        title={["Restoring movement,", "restoring lives."]}
        lead="We started in Lagos because the right expertise, technology and patient-centred care had not yet arrived for millions of people across Africa."
      />
      <Care />
      <section className="ob-sec ob-sec--ink">
        <div className="ob-wrap">
          <h2 className="ob-h2" style={{ margin: "0 0 48px" }}>
            What <span className="ob-em ob-em--gold">drives us.</span>
          </h2>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "40px 48px" }}
          >
            {VALUES.map(([name, text]) => (
              <div key={name} style={{ borderTop: "2px solid #d9bc45", paddingTop: "20px" }}>
                <h3 style={{ margin: "0 0 10px", font: "600 28px/1.25 'Playfair Display', Georgia, serif" }}>{name}</h3>
                <p style={{ margin: "0", color: "#c9d0ee" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Founder />
      <OurPromise plain />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default About;
