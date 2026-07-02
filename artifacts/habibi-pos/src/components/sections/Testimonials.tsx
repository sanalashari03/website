import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Tariq Al-Fayed',
    role: 'Operations Director, Prime Dine Group',
    initials: 'TA',
    color: 'from-violet-500 to-purple-700',
    quote: "Switching to HabibiPOS transformed our multi-branch operations. The analytics are pristine, and the system never falters during peak Dubai weekends.",
  },
  {
    name: 'Aisha Rahman',
    role: 'Founder, Lux Spa Collective',
    initials: 'AR',
    color: 'from-fuchsia-500 to-pink-600',
    quote: "We needed a system that felt as premium as our brand. HabibiPOS delivers an elegant booking flow and unmatched reliability. A true game changer.",
  },
  {
    name: 'James Calloway',
    role: 'CEO, Urban Retail Tech',
    initials: 'JC',
    color: 'from-indigo-500 to-violet-600',
    quote: "The seamless integration with local payment gateways and real-time inventory sync saved us countless hours. The gold-standard in POS software.",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            Client Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Industry Leaders
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Over 5,000 businesses across the UAE and Gulf region trust HabibiPOS to power their operations daily.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-card p-8 rounded-3xl border border-border shadow-lg relative group"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              <div className="flex text-yellow-400 mb-5">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-base text-foreground mb-8 leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center mt-auto">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center mr-4 flex-shrink-0`}>
                  <span className="text-white text-sm font-bold">{t.initials}</span>
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-sm">{t.name}</h4>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
