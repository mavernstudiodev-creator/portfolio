import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TornDivider } from './components/TornDivider';
import { PersonaBand } from './components/PersonaBand';
import { ProgrammerSection } from './components/ProgrammerSection';
import { ExplorerSection } from './components/ExplorerSection';
import { CreatorSection } from './components/CreatorSection';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { ToolkitSection } from './components/ToolkitSection';
import { ContactSection } from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHeaderVisible(true);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <div className="paper-grain" aria-hidden="true" />
      <CustomCursor />

      <Navbar visible={headerVisible} onNavigate={handleNavigate} />

      <main>
        <HeroSection onHeaderVisible={setHeaderVisible} onNavigate={handleNavigate} />
        <TornDivider topColor="vermilion" bottomColor="cream" />
        <PersonaBand />
        <TornDivider topColor="vermilion" bottomColor="cream" flip />
        <ProgrammerSection />
        <TornDivider topColor="cream" bottomColor="vermilion" />
        <ExplorerSection />
        <TornDivider topColor="vermilion" bottomColor="cream" flip />
        <CreatorSection />
        <AboutSection />
        <TornDivider topColor="cream" bottomColor="vermilion" flip />
        <JourneySection />
        <TornDivider topColor="vermilion" bottomColor="cream" />
        <ProjectsSection />
        <TornDivider topColor="cream" bottomColor="vermilion" flip />
        <ToolkitSection />
        <ContactSection />
      </main>
      <SpeedInsights />
    </>
  );
}

export default App;
