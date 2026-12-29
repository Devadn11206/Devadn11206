import { useState, useCallback } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig } from 'framer-motion';
import { IntroExperience } from './components/Intro/IntroExperience';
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
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <AnimatePresence mode="wait">
          {showIntro && (
            <IntroExperience key="intro" onComplete={handleIntroComplete} />
          )}
        </AnimatePresence>

        {!showIntro && (
          <>
            <Navigation onReplayIntro={handleReplayIntro} />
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
          </>
        )}
      </LayoutGroup>
    </MotionConfig>
  );
}

export default App;
