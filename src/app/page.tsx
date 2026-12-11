import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { GooeyNav } from "@/components/GooeyNav";
import { Hero } from "@/components/hero/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Spotlight } from "@/components/sections/Spotlight";
import { Together } from "@/components/sections/Together";
import { Contact } from "@/components/sections/Contact";
import { Assistant } from "@/components/Assistant";
import { PinSection } from "@/components/ui/PinSection";

export default function Home() {
  return (
    <>
      <Preloader />
      <main className="min-h-screen pb-3">
        <ScrollProgress />
        <GooeyNav />
        <PinSection>
          <Hero />
        </PinSection>
        <PinSection pull>
          <Skills />
        </PinSection>
        <PinSection pull pin={false}>
          <Projects />
        </PinSection>
        <PinSection>
          <Experience />
        </PinSection>
        <PinSection pull>
          <Spotlight />
        </PinSection>
        <PinSection pull pin={false}>
          <Together />
        </PinSection>
        <Contact />
      </main>
      <Assistant />
    </>
  );
}
