import React from "react";
import Header from "../sections/Header";
import PageHero from "../sections/PageHero";
import ModelViewer from "../sections/ModelViewer";
import ServiceCards from "../sections/ServiceCards";
import ContactSection from "../sections/ContactSection";
import Footer from "../sections/Footer";
import { SERVICES } from "../sections/services";
import { WHATSAPP_LINK } from "../site";

const CHOICE = { consultations: 0, maintenance: 1, components: 2, rehabilitation: 4 }; // in the contact form

const ServiceDetail = ({ slug }) => {
  const s = SERVICES.find((x) => x.slug === slug);

  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          label={s.name}
          title={s.title}
          lead={s.lead}
          buttons={
            <>
              <a className="ob-pill ob-pill--white" href="#contact">
                Book a consultation
              </a>
              <a className="ob-pill ob-pill--line" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </>
          }
        >
          <ModelViewer key={s.model} model={s.model} />
        </PageHero>
        <section className="ob-sec">
          <div
            className="ob-wrap"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              gap: "56px clamp(40px, 6vw, 96px)",
              alignItems: "center",
            }}
          >
            <img
              src={`/img/${s.img}-960.webp`}
              srcSet={`/img/${s.img}-560.webp 560w, /img/${s.img}-960.webp 960w`}
              sizes="(max-width: 980px) 92vw, 600px"
              alt={s.alt}
              loading="lazy"
              style={{ display: "block", width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: "28px" }}
            />
            <div>
              <h2 className="ob-h2" style={{ margin: "0 0 24px" }}>
                {s.heading[0]} <span className="ob-em">{s.heading[1]}</span>
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p} style={{ margin: "0 0 18px", fontSize: "18px", color: "#454b66" }}>
                  {p}
                </p>
              ))}
              <ul className="ob-points">
                {s.points.map((p) => (
                  <li key={p}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#a88a1c">
                      <path d="M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z" />
                    </svg>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="ob-sec ob-sec--pale">
          <div className="ob-wrap">
            <h2 className="ob-h2" style={{ margin: "0 0 40px" }}>
              What else <span className="ob-em">can we help with?</span>
            </h2>
            <ServiceCards except={s.slug} />
          </div>
        </section>
        <ContactSection key={s.slug} choose={CHOICE[s.slug]} />
      </main>
      <Footer />
    </>
  );
};

export default ServiceDetail;
