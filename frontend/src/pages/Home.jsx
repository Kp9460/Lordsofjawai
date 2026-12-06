import Hero from "../sections/Hero";
import SafariPackages from "../sections/SafariPackages";
import About from "../sections/About";
import WhyChooseUs from "../sections/WhyChooseUs";
import Gallery from "../sections/Gallery";
import Reviews from "../sections/Reviews";
import BookingSection from "../sections/BookingSection";
import FAQSection from "../sections/FAQSection";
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
      <FAQSection />
    </>
  );
}

export default Home;
