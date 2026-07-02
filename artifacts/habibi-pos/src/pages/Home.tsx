import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Industries } from '@/components/sections/Industries';
import { Features } from '@/components/sections/Features';
import { Statistics } from '@/components/sections/Statistics';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Testimonials } from '@/components/sections/Testimonials';
import { Integrations } from '@/components/sections/Integrations';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Industries />
        <Features />
        <Statistics />
        <HowItWorks />
        <Testimonials />
        <Integrations />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
