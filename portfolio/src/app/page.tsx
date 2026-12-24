import { Demos } from "@/sections/demos";
import { HeroSection } from "@/sections/hero-section";
import { ProjectsSection } from "@/sections/projects-section";
import { AboutSection } from "@/sections/about-section";
import { ContactSection } from "@/sections/contact-section";
import { Reveal } from "@/components/reveal";
export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <main>
        <HeroSection />
        <ProjectsSection />
        <Demos />
        <AboutSection />
      </main>
      <ContactSection />
      <Reveal />
    </>
  );
}
