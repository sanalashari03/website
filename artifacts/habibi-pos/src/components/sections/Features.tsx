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

export function Features() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-6"
            >
              Enterprise Power.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Intuitive Design.
              </span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground mb-8"
            >
              HabibiPOS brings the sophistication of enterprise ERP systems into a beautiful, easy-to-use point of sale that your staff will master in minutes.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-30" />
              <img 
                src={restaurantBanner} 
                alt="Dashboard Analytics" 
                className="relative rounded-xl shadow-xl border border-white/10"
              />
            </motion.div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card p-6 rounded-2xl border border-border/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:text-white transition-all">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
