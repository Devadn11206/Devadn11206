import { useState, useCallback } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, useReducedMotion } from 'framer-motion';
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

const INTRO_SEEN_KEY = 'dev_intro_seen_2026';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
  });

  const handleIntroComplete = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setShowIntro(true);
  }, []);

  const isIntroActive = showIntro && !prefersReducedMotion;

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <AnimatePresence mode="wait">
          {isIntroActive && (
            <IntroExperience key="intro" onComplete={handleIntroComplete} />
          )}
        </AnimatePresence>

        {!isIntroActive && (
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
