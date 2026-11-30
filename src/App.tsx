import { useEffect, useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About, Campaigns, Socials } from './components/Sections';
import { LearningCenter } from './components/LearningCenter';
import { Portfolio } from './components/Portfolio';
import { Brands } from './components/Brands';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

const sectionIds = ['home', 'about', 'connect', 'tutorials', 'campaigns', 'portfolio', 'brands', 'faq'];

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const threshold = Math.min(window.innerHeight * 0.3, 220);
      let current = 'home';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= threshold) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 30) current = 'faq';
      setActiveSection(current === 'connect' ? 'about' : current === 'faq' ? 'brands' : current);
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); window.cancelAnimationFrame(frame); };
  }, []);
  return activeSection;
}

function useSectionReveals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px 30px 0px' });
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('reveal-pending');
        observer.observe(element);
      }
    });
    return () => { observer.disconnect(); elements.forEach((element) => element.classList.remove('reveal-pending')); };
  }, []);
}

export default function App() {
  const activeSection = useActiveSection();
  useSectionReveals();
  return (
    <>
      <Header activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <About />
        <Socials />
        <LearningCenter />
        <Campaigns />
        <Portfolio />
        <Brands />
        <FAQ />
      </main>
      <Footer />
      <SpeedInsights />
    </>
  );
}
