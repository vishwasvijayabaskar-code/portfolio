import { useEffect } from 'react';
import Hero from '../components/Hero/Hero.jsx';
import About from '../components/About/About.jsx';
import Projects from '../components/Projects/Projects.jsx';
import Skills from '../components/Skills/Skills.jsx';
import Activities from '../components/Activities/Activities.jsx';
import Contact from '../components/Contact/Contact.jsx';

export default function HomePage({ isDesktop }) {
  useEffect(() => {
    document.title = 'Vishwas Vijayabaskar | Puzzles to Problems';
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <Projects isDesktop={isDesktop} />
      <Skills />
      <Activities />
      <Contact />
    </main>
  );
}
