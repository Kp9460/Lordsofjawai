import Hero from "../sections/Hero";
import About from "../sections/About";
import SafariPackages from "../sections/SafariPackages";
import WhyChooseUs from "../sections/WhyChooseUs";
import Gallery from "../sections/Gallery";
import Reviews from "../sections/Reviews";
import BookingSection from "../sections/BookingSection";
import Contact from "../sections/Contact";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <SafariPackages />
      <WhyChooseUs />
      <Gallery />
      <Reviews />
      <BookingSection />
      <Contact />
    </>
  );
}

export default Home;