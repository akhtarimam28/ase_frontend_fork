import PageShell from "./components/PageShell";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import SolarLiveSection from "./components/SolarLiveSection";
import AboutIntro from "./components/AboutIntro";
import WhyChoose from "./components/WhyChoose";
import ProductsShowcase from "./components/ProductsShowcase";
import Process from "./components/Process";
import CaseStudies from "./components/CaseStudies";
import Impact from "./components/Impact";
import Testimonials from "./components/Testimonials";
import Partners from "./components/Partners";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";

// Story: promise → pick your need → see it work & your savings → the payoff → real projects → reviews
// → why us → how easy it is → what we install → brands → who we are → objections → final enquiry.
export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Solutions />
      <SolarLiveSection />
      <Impact />
      <CaseStudies />
      <Testimonials />
      <WhyChoose />
      <Process />
      <ProductsShowcase />
      <Partners />
      <AboutIntro />
      <FAQ />
      <Contact />
    </PageShell>
  );
}
