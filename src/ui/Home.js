import React from "react";
import InnerHeader from "../components/InnerHeader";
import Footer from "../components/Footer";
import Carousel from "../components/Carousel";
import Models3D from "../components/Models3D";
import ClientList from "../components/ClientList";
import ServiceList from "../components/ServiceList";
import Revenue from "../components/Revenue";
import Faq from "../components/Faq";
import Testimonials from "../components/Testimonials";

const Home = () => {
  return (
    <>
      <InnerHeader />
      <main id="main">
        <Carousel />
        <ServiceList/>
        <Models3D/>
        <ClientList/>
       <Revenue/>
        <Faq/>
        <Testimonials/>
      </main>
      <Footer />
    </>
  );
};

export default Home;




