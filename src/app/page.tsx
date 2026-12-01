
import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import TechStack from "@/components/sections/TechStack";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip">

      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Services />
        <TechStack />
        <About />
        <Experience />
        <Education />
      </main>

    </div>
  );
}
