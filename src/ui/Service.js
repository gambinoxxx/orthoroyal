import React from "react";
import Header from "../sections/Header";
import PageHero from "../sections/PageHero";
import ServiceCards from "../sections/ServiceCards";
import Models from "../sections/Models";
import Steps from "../sections/Steps";
import ContactSection from "../sections/ContactSection";
import Footer from "../sections/Footer";
import { WHATSAPP_LINK } from "../site";

const Service = () => (
  <>
    <Header />
    <main id="main">
      <PageHero
        label="Our services"
        title={["Everything your device needs,", "in one place."]}
        lead="From your first consultation to long-term rehabilitation, one clinic in Lagos looks after you and your device."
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
      />
      <section className="ob-sec ob-sec--pale">
        <div className="ob-wrap">
          <h2 className="ob-h2" style={{ margin: "0 0 40px" }}>
            How can <span className="ob-em">we help you?</span>
          </h2>
          <ServiceCards />
        </div>
      </section>
      <Models />
      <Steps />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Service;
