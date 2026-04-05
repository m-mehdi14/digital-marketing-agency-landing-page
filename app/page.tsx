import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import WhyUs from "@/components/WhyUs";

function SectionRule() {
  return <div className="h-px w-full bg-divider" aria-hidden />;
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionRule />
        <Services />
        <SectionRule />
        <WhyUs />
        <SectionRule />
        <HowItWorks />
        <SectionRule />
        <Testimonials />
        <SectionRule />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
