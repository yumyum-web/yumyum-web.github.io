import { useEffect } from 'react';
import TopBar from '@/components/TopBar';
import StatusBar from '@/components/StatusBar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function App() {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const map: Record<string, string> = {
        '1': '#about',
        '2': '#skills',
        '3': '#projects',
        '4': '#contact',
      };
      if (map[e.key]) {
        document.querySelector(map[e.key])?.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === 'g') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#040a05] text-green-200 antialiased">
      <TopBar />
      <main className="pb-14">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <StatusBar />
    </div>
  );
}
