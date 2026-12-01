import { Navbar } from "@/components/nav/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Freight } from "@/components/sections/Freight";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyWellgo } from "@/components/sections/WhyWellgo";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Freight />
        <WhyWellgo />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
