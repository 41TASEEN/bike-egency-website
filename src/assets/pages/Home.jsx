import { Helmet } from "react-helmet-async";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import Features from "../components/Features/Features";
import Bikes from "../components/Bikes/Bikes";
import Testimonials from "../components/Testimonials/Testimonials";
import FAQ from "../components/FAQ/FAQ";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import ScrollToTop from "../components/Common/ScrollToTop";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>
          Bike Agency | Premium Bikes & Services
        </title>

        <meta
          name="description"
          content="Explore premium sports, cruiser, adventure and electric bikes with trusted service and support."
        />
      </Helmet>

      <Navbar />
      <Hero />
      <About />
      <Services />
      <Features />
      <Bikes />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Home;