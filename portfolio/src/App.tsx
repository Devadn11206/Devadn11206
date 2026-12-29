import { lazy, Suspense, useState, useCallback } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig } from 'framer-motion';
import { BotanicalCursor } from './components/BotanicalCursor/BotanicalCursor';
import { IntroExperience } from './components/Intro/IntroExperience';
import { Navigation } from './components/Navigation/Navigation';
import { Hero } from './components/Hero/Hero';
import { SectionDivider } from './components/Common/DigitalGardenDecor';

const About = lazy(() => import('./components/About/About').then((m) => ({ default: m.About })));
const Research = lazy(() => import('./components/Research/Research').then((m) => ({ default: m.Research })));
const Publications = lazy(() =>
  import('./components/Publications/Publications').then((m) => ({ default: m.Publications }))
);
const Projects = lazy(() => import('./components/Projects/Projects').then((m) => ({ default: m.Projects })));
const Experience = lazy(() =>
  import('./components/Experience/Experience').then((m) => ({ default: m.Experience }))
);
const Skills = lazy(() => import('./components/Skills/Skills').then((m) => ({ default: m.Skills })));
const Achievements = lazy(() =>
  import('./components/Achievements/Achievements').then((m) => ({ default: m.Achievements }))
);
const Contact = lazy(() => import('./components/Contact/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer/Footer').then((m) => ({ default: m.Footer })));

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
              <Suspense fallback={null}>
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
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          </>
        )}
      </LayoutGroup>
    </MotionConfig>
  );
}

export default App;
