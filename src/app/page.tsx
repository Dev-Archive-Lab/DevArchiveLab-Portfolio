import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <ServicesMarquee />
      <Services />
      <Work />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
