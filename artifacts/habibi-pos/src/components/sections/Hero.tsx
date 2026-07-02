import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';
import posHeader from '@assets/POSHeader2_1782982100151.png';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background min-h-[90vh] flex flex-col justify-center">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-[100px] rounded-full transform -translate-y-1/2 animate-pulse" style={{ animationDuration: '4s' }} />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-accent mr-2 animate-ping" />
            The Ultimate Cloud POS for the Middle East
          </span>
          
          <h1 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-heading)] tracking-tight text-foreground mb-8">
            Transform Your Business with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Premium Tech
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Experience gold-class service meets cutting-edge technology. Designed for Dubai's finest restaurants, retail stores, and salons.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-all border-0 shadow-[0_0_40px_-10px_rgba(124,58,237,0.5)]">
              Get Free Demo <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-background/50 backdrop-blur-sm border-border hover:bg-muted">
              <PlayCircle className="mr-2 w-5 h-5" /> Watch Video
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 lg:mt-24 relative mx-auto max-w-5xl perspective-1000"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 h-full w-full pointer-events-none" />
          <img 
            src={posHeader} 
            alt="HabibiPOS Interface on Multiple Devices" 
            className="w-full h-auto rounded-2xl shadow-2xl border border-white/10"
            style={{ transform: 'rotateX(5deg) scale(1.02)' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
