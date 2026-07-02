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
        transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className="py-28 bg-muted/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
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
            className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            Deployment{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Perfected
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            A frictionless onboarding experience engineered for businesses that cannot afford downtime.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 relative">
          <AnimatedLine />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 + 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="relative text-center group"
            >
              {/* Step icon circle */}
              <div className="relative inline-flex items-center justify-center mb-8">
                <motion.div
                  className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color} blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300`}
                  style={{ width: 96, height: 96 }}
                />
                <div className="relative w-24 h-24 rounded-full bg-background border-2 border-border shadow-xl flex items-center justify-center group-hover:border-primary/40 transition-colors duration-300 z-10">
                  <div className={`absolute inset-3 rounded-full bg-gradient-to-br ${step.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                  <step.icon className="w-10 h-10 text-primary relative z-10" />
                </div>
                {/* Step number badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 + 0.5, type: 'spring', stiffness: 300 }}
                  className={`absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center font-bold text-sm shadow-lg z-20`}
                >
                  {idx + 1}
                </motion.div>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border/50 group-hover:border-primary/20 group-hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-accent/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <h3 className="text-xl font-bold mb-3 text-foreground relative z-10">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed relative z-10">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
