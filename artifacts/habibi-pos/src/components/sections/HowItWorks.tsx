import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, Settings2, Rocket } from 'lucide-react';

const steps = [
  {
    icon: PackageSearch,
    title: 'Consultation & Setup',
    desc: 'Our enterprise team analyzes your workflow and provisions your hardware with white-glove delivery.'
  },
  {
    icon: Settings2,
    title: 'Bespoke Configuration',
    desc: 'We migrate your menu, inventory, and staff data, configuring every setting to match your brand standards.'
  },
  {
    icon: Rocket,
    title: 'Launch & Scale',
    desc: 'Go live with confidence supported by on-site training and 24/7 dedicated account management.'
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-4">
            Deployment <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Perfected</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A frictionless onboarding experience engineered for businesses that cannot afford downtime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/20 via-accent/50 to-primary/20" />
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative text-center"
            >
              <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-background border-2 border-primary/20 shadow-xl mb-6 z-10">
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-primary to-accent opacity-10" />
                <step.icon className="w-10 h-10 text-primary relative z-10" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm shadow-lg">
                  {idx + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
