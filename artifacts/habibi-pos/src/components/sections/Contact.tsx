import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Phone, User, Building2, ChevronDown } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 bg-[#0D0A1E] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-60 pointer-events-none" />
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[700px] h-[300px] bg-gradient-to-r from-primary/15 to-accent/15 blur-3xl pointer-events-none"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl"
        >
          <div className="text-center mb-8 sm:mb-10">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 text-[#E9D5FF] text-sm font-medium mb-4"
            >
              Get In Touch
            </motion.span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Request a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Free Demo
              </span>
            </h2>
            <p className="text-[#E9D5FF]/70 text-base sm:text-lg max-w-xl mx-auto">
              See how HabibiPOS can elevate your business operations. Our team responds within 24 hours.
            </p>
          </div>

          <form className="space-y-4 sm:space-y-5" onSubmit={e => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Full Name
                </label>
                <Input
                  data-testid="input-contact-name"
                  className="bg-white/5 border-white/15 text-white placeholder:text-white/30 h-11 sm:h-12 focus-visible:ring-primary focus-visible:border-primary/50 rounded-xl"
                  placeholder="Ahmed Al-Mansouri"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" /> Business Name
                </label>
                <Input
                  data-testid="input-contact-business"
                  className="bg-white/5 border-white/15 text-white placeholder:text-white/30 h-11 sm:h-12 focus-visible:ring-primary focus-visible:border-primary/50 rounded-xl"
                  placeholder="Your Business"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> Phone Number
                </label>
                <Input
                  data-testid="input-contact-phone"
                  className="bg-white/5 border-white/15 text-white placeholder:text-white/30 h-11 sm:h-12 focus-visible:ring-primary focus-visible:border-primary/50 rounded-xl"
                  placeholder="+971 50 123 4567"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF]">Business Type</label>
                <div className="relative">
                  <select
                    data-testid="select-contact-type"
                    className="flex h-11 sm:h-12 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                  >
                    <option value="restaurant" className="bg-[#0D0A1E]">Restaurant</option>
                    <option value="retail" className="bg-[#0D0A1E]">Retail</option>
                    <option value="salon" className="bg-[#0D0A1E]">Salon &amp; Spa</option>
                    <option value="hospitality" className="bg-[#0D0A1E]">Hospitality</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              data-testid="button-contact-submit"
              className="w-full h-12 sm:h-14 text-base sm:text-lg bg-gradient-to-r from-primary to-accent text-white border-0 hover:opacity-90 transition-opacity rounded-xl shadow-[0_4px_30px_-6px_rgba(124,58,237,0.5)]"
            >
              Schedule My Demo
            </Button>
            <p className="text-center text-xs text-[#E9D5FF]/50">
              Our enterprise sales team will contact you within 24 hours.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
