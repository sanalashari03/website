import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, ShoppingBag, Scissors, Building2, CheckCircle2 } from 'lucide-react';
import posScreen1 from '@assets/posScreen1_1782982100152.webp';
import posScreen2 from '@assets/posScreen2_1782982100154.webp';
import retailBanner from '@assets/retailPOSBanner_1782982100155.webp';

const industries = [
  {
    id: 'restaurant',
    name: 'Restaurant',
    icon: Utensils,
    title: 'Built for High-Volume Dining',
    description: 'From quick-service to fine dining, our POS handles complex orders, kitchen displays, and table management seamlessly.',
    bullets: ['Table & delivery order management', 'Kitchen Display System (KDS)', 'Split bills & multi-payment'],
    image: posScreen2,
  },
  {
    id: 'retail',
    name: 'Retail',
    icon: ShoppingBag,
    title: 'Intelligent Inventory & Checkout',
    description: 'Scale your retail operations with smart inventory tracking, multi-branch management, and ultra-fast barcode scanning.',
    bullets: ['Real-time stock & reorder alerts', 'Multi-branch inventory sync', 'Barcode scanning & IMEI tracking'],
    image: retailBanner,
  },
  {
    id: 'salon',
    name: 'Salon & Spa',
    icon: Scissors,
    title: 'Booking & Loyalty Elegance',
    description: 'Manage appointments, staff schedules, and client preferences in one place with integrated loyalty programs.',
    bullets: ['Appointment & stylist management', 'Client history & loyalty rewards', 'Product retail & service billing'],
    image: posScreen1,
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    icon: Building2,
    title: 'Unrivaled Guest Experiences',
    description: 'Connect your hotel property management with restaurant and spa services for a unified guest ecosystem.',
    bullets: ['PMS integration for room charges', 'Multi-outlet unified reporting', 'Guest history & preferences'],
    image: posScreen2,
  },
];

export function Industries() {
  const [activeTab, setActiveTab] = useState(industries[0].id);
  const active = industries.find(i => i.id === activeTab) || industries[0];

  return (
    <section id="industries" className="py-16 sm:py-20 lg:py-28 bg-muted/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            Industry Solutions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            Tailored for Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Industry</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Specialized solutions designed to meet the unique demands of top-tier businesses across the GCC.
          </motion.p>
        </div>

        {/* Tab pills — horizontally scrollable on mobile */}
        <div className="relative mb-8 sm:mb-12">
          <div className="flex overflow-x-auto gap-2 pb-2 sm:pb-0 sm:flex-wrap sm:justify-center scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {industries.map((ind) => {
              const Icon = ind.icon;
              const isActive = activeTab === ind.id;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveTab(ind.id)}
                  data-testid={`tab-industry-${ind.id}`}
                  className={`flex-shrink-0 flex items-center px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                      : 'bg-background text-foreground hover:bg-primary/10 border border-border/60'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2 flex-shrink-0" />
                  {ind.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content card */}
        <div className="relative bg-background rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl border border-border/50 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid md:grid-cols-2 gap-8 md:gap-12 items-center"
            >
              {/* Text */}
              <div className="order-2 md:order-1">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary mb-5">
                  <active.icon className="w-5 h-5" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground leading-tight">{active.title}</h3>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">{active.description}</p>
                <ul className="space-y-3">
                  {active.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-3 text-foreground text-sm sm:text-base"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      {b}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Image */}
              <div className="order-1 md:order-2 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 to-accent/15 rounded-2xl blur-2xl transform rotate-2 pointer-events-none" />
                <img
                  src={active.image}
                  alt={active.title}
                  className="relative rounded-xl sm:rounded-2xl shadow-2xl border border-border w-full object-cover max-h-64 sm:max-h-80 md:max-h-none object-top"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
