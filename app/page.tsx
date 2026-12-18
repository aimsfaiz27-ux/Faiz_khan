import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { MotionTeaser } from "@/components/sections/motion-teaser";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { CvBlock } from "@/components/sections/cv-block";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <MotionTeaser />
        <Experience />
        <Skills />
        <CvBlock />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
