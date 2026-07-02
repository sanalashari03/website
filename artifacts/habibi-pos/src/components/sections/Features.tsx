import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, LayoutDashboard, Store, Heart, CreditCard, Monitor, BarChart, Settings } from 'lucide-react';
import restaurantBanner from '@assets/restaurantPOSBanner_1782982100155.webp';

const features = [
  { icon: Cloud, title: 'Cloud Sync', desc: 'Real-time synchronization across all your branches instantly.' },
  { icon: LayoutDashboard, title: 'Inventory Management', desc: 'Track stock levels, set low-stock alerts, and automate purchase orders.' },
  { icon: Store, title: 'Multi-Branch', desc: 'Manage an entire franchise network from a single dashboard.' },
  { icon: Heart, title: 'Customer Loyalty', desc: 'Built-in reward programs to keep your best customers returning.' },
  { icon: CreditCard, title: 'Seamless Payments', desc: 'Integrated with top GCC payment gateways for frictionless checkout.' },
  { icon: Monitor, title: 'Kitchen Display', desc: 'Streamline back-of-house operations with digital tickets.' },
  { icon: BarChart, title: 'Advanced Analytics', desc: 'Actionable insights and reports sent straight to your device.' },
  { icon: Settings, title: 'Custom Workflows', desc: 'Highly adaptable configurations to match your exact processes.' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }
};

const textVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (delay: number) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
  })
};

export function Features() {
  return (
    <section id="features" className="py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text + image */}
          <div>
            <motion.span
              custom={0}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5"
            >
              Platform Features
            </motion.span>

            <motion.h2
              custom={0.1}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6 leading-tight"
            >
              Enterprise Power.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Intuitive Design.
              </span>
            </motion.h2>

            <motion.p
              custom={0.2}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-lg text-muted-foreground mb-10 leading-relaxed"
            >
              HabibiPOS brings the sophistication of enterprise ERP systems into a beautiful, easy-to-use point of sale that your staff will master in minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative group"
            >
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-2xl blur-xl opacity-25"
                animate={{ opacity: [0.2, 0.35, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <img
                src={restaurantBanner}
                alt="Dashboard Analytics"
                className="relative rounded-2xl shadow-2xl border border-white/10 group-hover:scale-[1.01] transition-transform duration-500"
              />
            </motion.div>
          </div>

          {/* Right: feature grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="relative bg-card p-6 rounded-2xl border border-border/50 overflow-hidden group cursor-default"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all duration-300">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold mb-2 text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
