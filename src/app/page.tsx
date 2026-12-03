
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import VisualEffects from "@/components/animations/VisualEffects";

import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import TechStack from "@/components/sections/TechStack";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip">

      <VisualEffects />

      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Services />
        <TechStack />
        <About />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />

    </div>
  );
}
