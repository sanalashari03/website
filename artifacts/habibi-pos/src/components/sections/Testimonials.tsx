import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Tariq Al-Fayed',
    role: 'Operations Director',
    company: 'Prime Dine Group',
    initials: 'TA',
    color: 'from-violet-500 to-purple-700',
    rating: 5,
    quote: "Switching to HabibiPOS transformed our multi-branch operations. The analytics are pristine, and the system never falters during peak Dubai weekends.",
  },
  {
    name: 'Aisha Rahman',
    role: 'Founder',
    company: 'Lux Spa Collective',
    initials: 'AR',
    color: 'from-fuchsia-500 to-pink-600',
    rating: 5,
    quote: "We needed a system that felt as premium as our brand. HabibiPOS delivers an elegant booking flow and unmatched reliability. A true game changer for our 8 locations.",
  },
  {
    name: 'James Calloway',
    role: 'CEO',
    company: 'Urban Retail Tech',
    initials: 'JC',
    color: 'from-indigo-500 to-violet-600',
    rating: 5,
    quote: "The seamless integration with local payment gateways and real-time inventory sync saved us countless hours. The gold-standard in UAE POS software.",
  },
  {
    name: 'Fatima Al-Mansoori',
    role: 'F&B Director',
    company: 'Royal Hospitality Group',
    initials: 'FM',
    color: 'from-purple-500 to-fuchsia-600',
    rating: 5,
    quote: "From the Burj Al Arab to our casual dining concepts — HabibiPOS scales beautifully across every tier of our portfolio.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
};

export function Testimonials() {
  return (
    <section className="py-28 bg-background overflow-hidden">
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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="relative bg-card p-7 rounded-3xl border border-border/60 group cursor-default overflow-hidden"
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${t.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />

              <div className="relative z-10">
                <Quote className="w-8 h-8 text-primary/15 mb-4" />

                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 + i * 0.05 + 0.3, type: 'spring', stiffness: 300 }}
                    >
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                <p className="text-sm text-foreground leading-relaxed mb-7 italic">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <span className="text-white text-xs font-bold">{t.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{t.name}</h4>
                    <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              {['from-violet-500 to-purple-700', 'from-fuchsia-500 to-pink-600', 'from-indigo-500 to-violet-600'].map((c, i) => (
                <div key={i} className={`w-7 h-7 rounded-full bg-gradient-to-br ${c} border-2 border-background flex items-center justify-center`}>
                  <span className="text-[9px] font-bold text-white">{['TA','AR','JC'][i]}</span>
                </div>
              ))}
            </div>
            <span><strong className="text-foreground">5,000+</strong> happy businesses</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
            <span className="ml-1"><strong className="text-foreground">4.9/5</strong> average rating</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
