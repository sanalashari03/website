import React from 'react';
import { motion, useInView } from 'framer-motion';
import { PackageSearch, Settings2, Rocket } from 'lucide-react';

const steps = [
  {
    icon: PackageSearch,
    title: 'Consultation & Setup',
    desc: 'Our enterprise team analyzes your workflow and provisions your hardware with white-glove delivery.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Settings2,
    title: 'Bespoke Configuration',
    desc: 'We migrate your menu, inventory, and staff data, configuring every setting to match your brand standards.',
    color: 'from-fuchsia-500 to-violet-600',
  },
  {
    icon: Rocket,
    title: 'Launch & Scale',
    desc: 'Go live with confidence supported by on-site training and 24/7 dedicated account management.',
    color: 'from-pink-500 to-fuchsia-600',
  },
];

function AnimatedLine() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div ref={ref} className="hidden md:block absolute top-14 left-[18%] right-[18%] h-0.5 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-primary via-accent to-primary"
        initial={{ scaleX: 0, originX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-muted/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            Onboarding Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            Deployment{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Perfected</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            A frictionless onboarding experience engineered for businesses that cannot afford downtime.
          </motion.p>
        </div>

        {/* Mobile: vertical stack. Desktop: horizontal row with line */}
        <div className="relative flex flex-col md:grid md:grid-cols-3 gap-6 md:gap-10">
          <AnimatedLine />

          {/* Mobile vertical connector lines */}
          <div className="md:hidden absolute left-[calc(1.5rem+24px)] top-16 bottom-16 w-0.5 bg-gradient-to-b from-primary/30 via-accent/40 to-primary/30" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.18 + 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative group"
            >
              {/* Mobile: horizontal layout per step */}
              <div className="flex md:flex-col md:items-center md:text-center gap-5 md:gap-0">
                {/* Icon circle */}
                <div className="relative flex-shrink-0 md:mb-8">
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color} blur-lg opacity-0 group-hover:opacity-35 transition-opacity duration-300`}
                    style={{ width: 80, height: 80 }}
                  />
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-background border-2 border-border shadow-xl flex items-center justify-center group-hover:border-primary/40 transition-colors duration-300 z-10">
                    <div className={`absolute inset-2 rounded-full bg-gradient-to-br ${step.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                    <step.icon className="w-7 h-7 sm:w-9 sm:h-9 text-primary relative z-10" />
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.18 + 0.45, type: 'spring', stiffness: 320 }}
                    className={`absolute -top-1.5 -right-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-lg z-20`}
                  >
                    {idx + 1}
                  </motion.div>
                </div>

                {/* Text */}
                <div className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-border/50 group-hover:border-primary/20 group-hover:shadow-md transition-all duration-300 relative overflow-hidden flex-1 md:flex-none md:w-full md:mt-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-accent/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 text-foreground relative z-10">{step.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed relative z-10">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
