import Hero from '@/components/sections/Hero';
import OpenSource from '@/components/sections/OpenSource';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <OpenSource />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
