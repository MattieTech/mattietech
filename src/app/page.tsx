import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import PinnedShowcase from "@/components/PinnedShowcase";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Timeline from "@/components/Timeline";
import OpenSource from "@/components/OpenSource";
import ResumeSection from "@/components/ResumeSection";
import Terminal from "@/components/Terminal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <PinnedShowcase />
        <Projects />
        <Experience />
        <Achievements />
        <Timeline />
        <OpenSource />
        <ResumeSection />
        <Terminal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
