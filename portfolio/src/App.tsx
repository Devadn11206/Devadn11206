import { MotionConfig } from 'framer-motion';
import { Navigation } from './components/Navigation/Navigation';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Research } from './components/Research/Research';
import { Publications } from './components/Publications/Publications';
import { Projects } from './components/Projects/Projects';
import { Experience } from './components/Experience/Experience';
import { Skills } from './components/Skills/Skills';
import { Achievements } from './components/Achievements/Achievements';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Research />
        <Publications />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
