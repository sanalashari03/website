import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, LayoutDashboard, Store, Heart, CreditCard, Monitor, BarChart, Settings } from 'lucide-react';
import restaurantBanner from '@assets/restaurantPOSBanner_1782982100155.webp';

const features = [
  { icon: Cloud, title: 'Cloud Sync', desc: 'Real-time synchronization across all your branches instantly.' },
  { icon: LayoutDashboard, title: 'Inventory', desc: 'Track stock levels, set alerts, and automate purchase orders.' },
  { icon: Store, title: 'Multi-Branch', desc: 'Manage a franchise network from a single dashboard.' },
  { icon: Heart, title: 'Loyalty', desc: 'Built-in reward programs to keep your best customers returning.' },
  { icon: CreditCard, title: 'Payments', desc: 'Integrated with top GCC payment gateways for frictionless checkout.' },
  { icon: Monitor, title: 'Kitchen Display', desc: 'Streamline back-of-house with digital order tickets.' },
  { icon: BarChart, title: 'Analytics', desc: 'Actionable insights and reports sent to your device.' },
  { icon: Settings, title: 'Custom Workflows', desc: 'Highly adaptable configurations to match your processes.' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: text + image */}
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 sm:mb-5"
            >
              Platform Features
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4 sm:mb-6 leading-tight"
            >
              Enterprise Power.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Intuitive Design.
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-10 leading-relaxed"
            >
              HabibiPOS brings the sophistication of enterprise ERP systems into a beautiful, easy-to-use point of sale your staff will master in minutes.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="relative group"
            >
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-2xl blur-xl opacity-20"
                animate={{ opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <img
                src={restaurantBanner}
                alt="Dashboard Analytics"
                className="relative rounded-xl sm:rounded-2xl shadow-2xl border border-white/10 w-full group-hover:scale-[1.01] transition-transform duration-500"
              />
            </motion.div>
          </div>

          {/* Right: feature grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.18 } }}
                className="relative bg-card p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-border/50 overflow-hidden group cursor-default"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left pointer-events-none" />
                <div className="relative z-10">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300">
                    <feature.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold mb-1.5 sm:mb-2 text-foreground">{feature.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
