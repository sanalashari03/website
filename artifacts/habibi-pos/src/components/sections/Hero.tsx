import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle, Star, Shield, Zap } from 'lucide-react';
import posHeader from '@assets/POSHeader2_1782982100151.png';

const floatingOrbs = [
  { size: 500, x: '5%', y: '5%', color: 'from-primary/25 to-violet-400/15', delay: 0, duration: 9 },
  { size: 380, x: '70%', y: '0%', color: 'from-accent/20 to-fuchsia-400/12', delay: 1.5, duration: 11 },
  { size: 300, x: '50%', y: '55%', color: 'from-primary/15 to-indigo-400/10', delay: 3, duration: 13 },
  { size: 240, x: '15%', y: '65%', color: 'from-accent/15 to-pink-400/8', delay: 2, duration: 10 },
];

const badges = [
  { icon: Star, text: '4.9/5 Rating', sub: 'G2 Reviews' },
  { icon: Shield, text: '99.9% Uptime', sub: 'Cloud SLA' },
  { icon: Zap, text: '< 2min Setup', sub: 'First Transaction' },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section ref={containerRef} className="relative pt-24 sm:pt-28 lg:pt-36 pb-8 md:pb-0 overflow-hidden bg-background">
      {/* Floating gradient orbs — hidden on very small screens for perf */}
      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${orb.color} blur-3xl pointer-events-none hidden sm:block`}
          style={{ width: orb.size, height: orb.size, left: orb.x, top: orb.y }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5], x: [0, 18, -8, 0], y: [0, -12, 8, 0] }}
          transition={{ duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(circle, #7C3AED 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 220 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-medium mb-6 sm:mb-8"
        >
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          The Ultimate Cloud POS for the Middle East
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-foreground mb-5 sm:mb-6 leading-[1.05]"
        >
          Transform Your
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-500 to-accent">
            Business Today
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 sm:mb-10 max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-2 sm:px-0"
        >
          Gold-class POS technology engineered for Dubai's finest restaurants, retail stores, and hospitality brands.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-4 sm:px-0"
        >
          <Button
            size="lg"
            data-testid="button-hero-demo"
            className="relative w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-all border-0 shadow-[0_4px_40px_-8px_rgba(124,58,237,0.55)] overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center">
              Get Free Demo <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            data-testid="button-hero-video"
            className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-all group"
          >
            <PlayCircle className="mr-2 w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:scale-110 transition-transform" />
            Watch Demo
          </Button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-10 sm:mb-16 px-4 sm:px-0"
        >
          {badges.map((b, i) => (
            <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <b.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
              </div>
              <span className="font-semibold text-foreground">{b.text}</span>
              <span className="text-muted-foreground/50 hidden xs:inline">·</span>
              <span className="hidden sm:inline text-muted-foreground">{b.sub}</span>
            </div>
          ))}
        </motion.div>

        {/* Product screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65 }}
          style={{ y: imageY }}
          className="relative mx-auto max-w-xs sm:max-w-2xl md:max-w-4xl lg:max-w-5xl px-0"
        >
          {/* Glow */}
          <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 rounded-3xl blur-2xl pointer-events-none" />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-40 md:h-56 bg-gradient-to-t from-background via-background/50 to-transparent z-10 pointer-events-none rounded-b-2xl" />
          <img
            src={posHeader}
            alt="HabibiPOS on multiple devices"
            className="relative w-full h-auto rounded-xl sm:rounded-2xl shadow-2xl border border-white/10 z-0"
            style={{ transform: 'perspective(900px) rotateX(3deg)' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
