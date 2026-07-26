'use client';

import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustBar } from '@/components/sections/TrustBar';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { FieldLogSection } from '@/components/sections/FieldLogSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { TechnologySection } from '@/components/sections/TechnologySection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (shouldReduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const elements = gsap.utils.toArray<HTMLElement>('.reveal');

    elements.forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [shouldReduceMotion]);

  return (
    <main id="content" className="min-h-screen bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-signal focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navigation />
      <HeroSection />
      <TrustBar />
      <AboutSection />
      <ServicesSection />
      <FieldLogSection />
      <IndustriesSection />
      <TechnologySection />
      <WhyUsSection />
      <ContactSection />
    </main>
  );
}
