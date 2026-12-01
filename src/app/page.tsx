
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import TechStack from "@/components/sections/TechStack";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Services />
        <TechStack />
      </main>
    </div>
  );
}
