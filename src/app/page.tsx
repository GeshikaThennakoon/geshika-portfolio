
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />

      <main>
        <Hero />
        <Projects />
      </main>
    </div>
  );
}
