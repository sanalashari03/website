import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0D0A1E] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-50" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
              Request a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Free Demo</span>
            </h2>
            <p className="text-[#E9D5FF] text-lg">See how HabibiPOS can elevate your business operations today.</p>
          </div>

          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF]">Full Name</label>
                <Input className="bg-white/5 border-white/10 text-white h-12 focus-visible:ring-primary" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF]">Business Name</label>
                <Input className="bg-white/5 border-white/10 text-white h-12 focus-visible:ring-primary" placeholder="Your Business" />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF]">Phone Number</label>
                <Input className="bg-white/5 border-white/10 text-white h-12 focus-visible:ring-primary" placeholder="+971 50 123 4567" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#E9D5FF]">Business Type</label>
                <select className="flex h-12 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="restaurant" className="bg-[#0D0A1E]">Restaurant</option>
                  <option value="retail" className="bg-[#0D0A1E]">Retail</option>
                  <option value="salon" className="bg-[#0D0A1E]">Salon & Spa</option>
                  <option value="hospitality" className="bg-[#0D0A1E]">Hospitality</option>
                </select>
              </div>
            </div>

            <Button className="w-full h-14 text-lg bg-gradient-to-r from-primary to-accent text-white border-0 hover:opacity-90 transition-opacity">
              Schedule My Demo
            </Button>
            <p className="text-center text-xs text-[#E9D5FF]/60 mt-4">Our enterprise sales team will contact you within 24 hours.</p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
