import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Globe, Server, Headphones } from 'lucide-react';

const stats = [
  { value: 5000, suffix: '+', label: 'Active Businesses', icon: TrendingUp, color: 'from-violet-400 to-purple-500' },
  { value: 15, suffix: '+', label: 'Countries Served', icon: Globe, color: 'from-fuchsia-400 to-pink-500' },
  { value: 99.9, suffix: '%', label: 'Cloud Uptime', icon: Server, color: 'from-indigo-400 to-violet-500' },
  { value: 24, suffix: '/7', label: 'VIP Support', icon: Headphones, color: 'from-purple-400 to-fuchsia-500' },
];

function Counter({ end, suffix = '', duration = 2.5 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
      else setCount(end);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{end % 1 !== 0 ? end.toFixed(1) : count.toLocaleString()}{suffix}</span>;
}

export function Statistics() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0D0A1E]">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/10"
        animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-accent/10"
        animate={{ scale: [1.08, 1, 1.08], opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Powering Growth{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E9D5FF] to-accent">
              Across the Region
            </span>
          </h2>
          <p className="text-[#E9D5FF]/60 text-lg">Numbers that reflect our commitment to excellence</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
              className="relative group"
            >
              {/* Glow */}
              <motion.div
                className={`absolute -inset-0.5 bg-gradient-to-br ${stat.color} rounded-2xl blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-300`}
              />
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.color}`} />

                <div className={`inline-flex w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} items-center justify-center mb-4 shadow-lg`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>

                <div className={`text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${stat.color} mb-2`}>
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[#E9D5FF]/70 text-sm font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
