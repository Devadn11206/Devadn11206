import { useState, useCallback } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig } from 'framer-motion';
import { BotanicalCursor } from './components/BotanicalCursor/BotanicalCursor';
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
import { SectionDivider } from './components/Common/DigitalGardenDecor';

const CURSOR_STORAGE_KEY = 'dev_botanical_cursor';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [cursorEnabled, setCursorEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem(CURSOR_STORAGE_KEY) !== '0';
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setShowIntro(true);
  }, []);

  const handleToggleCursor = useCallback(() => {
    setCursorEnabled((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(CURSOR_STORAGE_KEY, next ? '1' : '0');
      }
      return next;
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BotanicalCursor enabled={cursorEnabled} />
      <LayoutGroup>
        <AnimatePresence mode="wait">
          {showIntro && (
            <IntroExperience key="intro" onComplete={handleIntroComplete} />
          )}
        </AnimatePresence>

        {!showIntro && (
          <>
            <Navigation
              onReplayIntro={handleReplayIntro}
              cursorEnabled={cursorEnabled}
              onToggleCursor={handleToggleCursor}
            />
            <main>
              <Hero />
              <SectionDivider variant="bud" color="#F2B5C4" />
              <About />
              <SectionDivider variant="star" color="#E8F044" />
              <Research />
              <SectionDivider variant="bud" color="#A7E8CE" />
              <Publications />
              <SectionDivider variant="star" color="#FF593D" />
              <Projects />
              <SectionDivider variant="bud" color="#F2B5C4" />
              <Experience />
              <SectionDivider variant="star" color="#244BFF" />
              <Skills />
              <SectionDivider variant="bud" color="#E8F044" />
              <Achievements />
              <SectionDivider variant="star" color="#A7E8CE" />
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
