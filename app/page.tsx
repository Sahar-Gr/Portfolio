import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TestingMindsetSection } from "@/components/sections/testing-mindset-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        id="top"
        className="min-h-screen bg-[#f7f7f3] text-black dark:bg-black dark:text-white"
      >
        <div className="mx-auto max-w-6xl px-6">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <TestingMindsetSection />
          <ContactSection />
        </div>
      </main>
    </>
  );
}