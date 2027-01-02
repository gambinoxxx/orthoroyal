import React from "react";
import Header from "../sections/Header";
import Hero from "../sections/Hero";
import NeedPicker from "../sections/NeedPicker";
import Care from "../sections/Care";
import Ticker from "../sections/Ticker";
import Models from "../sections/Models";
import OurPromise from "../sections/OurPromise";
import Steps from "../sections/Steps";
import Marquee from "../sections/Marquee";
import ServicesList from "../sections/ServicesList";
import Founder from "../sections/Founder";
import Stories from "../sections/Stories";
import Questions from "../sections/Questions";
import ContactSection from "../sections/ContactSection";
import Footer from "../sections/Footer";

const Home = () => (
  <>
    <Header />
    <main id="main">
      <Hero />
      <NeedPicker />
      <Care />
      <Ticker />
      <Models />
      <OurPromise />
      <Steps />
      <Marquee />
      <ServicesList />
      <Founder />
      <Stories />
      <Questions />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Home;
