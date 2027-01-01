import React from "react";
import { Link } from "react-router-dom";
import Header from "../sections/Header";
import PageHero from "../sections/PageHero";
import Footer from "../sections/Footer";

const NoPage = () => (
  <>
    <Header book="/contact" />
    <main id="main">
      <PageHero
        label="Page not found"
        title={["This page", "has moved on."]}
        lead="The page you are looking for is not here. The home page is a good place to start again."
        buttons={
          <>
            <Link className="ob-pill ob-pill--white" to="/">
              Back to home
            </Link>
            <Link className="ob-pill ob-pill--line" to="/contact">
              Contact us
            </Link>
          </>
        }
      />
    </main>
    <Footer />
  </>
);

export default NoPage;
