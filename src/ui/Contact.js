import React from "react";
import Header from "../sections/Header";
import PageHero from "../sections/PageHero";
import ContactSection from "../sections/ContactSection";
import Questions from "../sections/Questions";
import Footer from "../sections/Footer";

const Contact = () => (
  <>
    <Header />
    <main id="main">
      <PageHero
        label="Contact us"
        title={["Let’s start", "a conversation."]}
        lead="Book a consultation, ask about a repair or just ask a question. Call, WhatsApp or send the form below."
      />
      <ContactSection />
      <Questions />
    </main>
    <Footer />
  </>
);

export default Contact;
