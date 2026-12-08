'use client';


import React from 'react';
import Hero from './Hero';
import { AboutSection, ServicesSection, WhyChooseUsSection } from './Features';
import { 
  CtaBanner, 
  ProcessSection, 
  FAQSection, 
  NewsSection,
  BottomBanner,
  BrandsSection,
  MapSection,
  ProjectsSection,
  JamaicaSection
} from './Sections';

export const LandingPage = () => (
  <>
    <Hero />
    <BrandsSection />
    <AboutSection />
    <ServicesSection />
    <WhyChooseUsSection />
    <JamaicaSection />
    <ProcessSection />
    <ProjectsSection />
    <CtaBanner />
    <FAQSection />
    <NewsSection />
    <MapSection />
    <BottomBanner />
  </>
);
