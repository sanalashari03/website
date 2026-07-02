import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle, Star, Shield, Zap } from 'lucide-react';
import posHeader from '@assets/POSHeader2_1782982100151.png';

const floatingOrbs = [
  { size: 400, x: '10%', y: '15%', color: 'from-primary/30 to-violet-400/20', delay: 0, duration: 8 },
  { size: 300, x: '75%', y: '10%', color: 'from-accent/25 to-fuchsia-400/15', delay: 1.5, duration: 10 },
  { size: 250, x: '55%', y: '60%', color: 'from-primary/20 to-indigo-400/15', delay: 3, duration: 12 },
  { size: 200, x: '20%', y: '70%', color: 'from-accent/20 to-pink-400/10', delay: 2, duration: 9 },
  { size: 180, x: '85%', y: '55%', color: 'from-violet-400/20 to-primary/15', delay: 4, duration: 11 },
];

const badges = [
  { icon: Star, text: '4.9/5 Rating', sub: 'G2 Reviews' },
  { icon: Shield, text: '99.9% Uptime', sub: 'Cloud SLA' },
  { icon: Zap, text: '< 2min Setup', sub: 'First Transaction' },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section ref={containerRef} className="relative pt-32 pb-0 lg:pt-44 overflow-hidden bg-background min-h-screen flex flex-col justify-center">
      {/* Floating gradient orbs */}
      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${orb.color} blur-3xl pointer-events-none`}
          style={{ width: orb.size, height: orb.size, left: orb.x, top: orb.y }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6], x: [0, 20, -10, 0], y: [0, -15, 10, 0] }}
          transition={{ duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, #7C3AED 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div style={{ y: textY }}>
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            The Ultimate Cloud POS for the Middle East
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-6 leading-[1.05]"
          >
            Transform Your
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-500 to-accent">
              Business Today
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Gold-class POS technology engineered for Dubai's finest restaurants, retail stores, and hospitality brands.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button
              size="lg"
              data-testid="button-hero-demo"
              className="relative h-14 px-8 text-lg bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-all border-0 shadow-[0_4px_40px_-8px_rgba(124,58,237,0.6)] overflow-hidden group"
            >
              <span className="relative z-10 flex items-center">
                Get Free Demo <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-testid="button-hero-video"
              className="h-14 px-8 text-lg border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-all group"
            >
              <PlayCircle className="mr-2 w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap items-center justify-center gap-6 mb-16"
          >
            {badges.map((b, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                  <b.icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="font-semibold text-foreground">{b.text}</span>
                <span className="hidden sm:inline text-muted-foreground/60">·</span>
                <span className="hidden sm:inline">{b.sub}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Product screenshot with parallax */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{ y: imageY, opacity: imageOpacity }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Glow behind image */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 rounded-3xl blur-2xl" />
          {/* Gradient fade at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/60 to-transparent z-10 pointer-events-none rounded-b-2xl" />
          <img
            src={posHeader}
            alt="HabibiPOS Interface on Multiple Devices"
            className="relative w-full h-auto rounded-2xl shadow-2xl border border-white/10 z-0"
            style={{ transform: 'perspective(1200px) rotateX(4deg)' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
