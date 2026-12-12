import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Services from "../components/Services.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import LocalExperts from "../components/LocalExperts.jsx";
import Reviews from "../components/Reviews.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Services />
        <HowItWorks />
        <LocalExperts />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}