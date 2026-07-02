import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, ShoppingBag, Scissors, Building2 } from 'lucide-react';
import posScreen1 from '@assets/posScreen1_1782982100152.webp';
import posScreen2 from '@assets/posScreen2_1782982100154.webp';
import retailBanner from '@assets/retailPOSBanner_1782982100155.webp';

const industries = [
  {
    id: 'restaurant',
    name: 'Restaurant POS',
    icon: Utensils,
    title: 'Built for High-Volume Dining',
    description: 'From quick-service to fine dining, our POS handles complex orders, kitchen displays, and table management seamlessly. Ensure your guests receive gold-class service every time.',
    image: posScreen2,
  },
  {
    id: 'retail',
    name: 'Retail POS',
    icon: ShoppingBag,
    title: 'Intelligent Inventory & Checkout',
    description: 'Scale your retail operations with smart inventory tracking, multi-branch management, and ultra-fast barcode scanning. Never miss a sale with our optimized checkout flow.',
    image: retailBanner,
  },
  {
    id: 'salon',
    name: 'Salon & Spa',
    icon: Scissors,
    title: 'Booking & Loyalty Elegance',
    description: 'Manage appointments, staff schedules, and client preferences in one place. Offer a premium experience with integrated loyalty programs and targeted marketing.',
    image: posScreen1,
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    icon: Building2,
    title: 'Unrivaled Guest Experiences',
    description: 'Connect your hotel property management with restaurant and spa services. A unified ecosystem that elevates the guest experience from check-in to check-out.',
    image: posScreen2, // Using as placeholder
  }
];

export function Industries() {
  const [activeTab, setActiveTab] = useState(industries[0].id);

  const activeIndustry = industries.find(i => i.id === activeTab) || industries[0];

  return (
    <section id="industries" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-4"
          >
            Tailored for Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Industry</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Specialized solutions designed to meet the unique demands of top-tier businesses across the GCC.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {industries.map((ind) => {
            const Icon = ind.icon;
            const isActive = activeTab === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`flex items-center px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' 
                    : 'bg-background text-foreground hover:bg-primary/10'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {ind.name}
              </button>
            );
          })}
        </div>

        <div className="relative bg-background rounded-3xl p-8 md:p-12 shadow-xl border border-border/50 overflow-hidden min-h-[500px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-12 items-center w-full"
            >
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-6">
                  <activeIndustry.icon className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-bold font-[family-name:var(--font-heading)] mb-4">{activeIndustry.title}</h3>
                <p className="text-lg text-muted-foreground mb-8">{activeIndustry.description}</p>
                <ul className="space-y-3 mb-8">
                  {[1, 2, 3].map((_, i) => (
                    <li key={i} className="flex items-center text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                      Premium industry-specific feature module
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-2xl blur-2xl transform rotate-3" />
                <img 
                  src={activeIndustry.image} 
                  alt={activeIndustry.title}
                  className="relative rounded-2xl shadow-2xl border border-border w-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
