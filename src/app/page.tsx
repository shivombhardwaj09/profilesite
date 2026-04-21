import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      {/* 
        This is a single page scroll application.
        Each section component has its own ID matching the Navbar links.
      */}
      <div className="flex flex-col w-full overflow-hidden">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </main>
  );
}
