import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const tiers = [
  {
    name: 'Starter',
    price: 'AED 299',
    period: '/month',
    desc: 'Essential features for single-location boutiques and cafes.',
    features: ['1 Register / Device', 'Basic Inventory Management', 'Standard Reports', 'Email Support'],
    isPopular: false
  },
  {
    name: 'Professional',
    price: 'AED 599',
    period: '/month',
    desc: 'Advanced capabilities for growing multi-branch operations.',
    features: ['Up to 5 Registers', 'Advanced Inventory & Purchase Orders', 'Kitchen Display System', 'API Access & Integrations', '24/7 Priority Support'],
    isPopular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'White-glove deployment for large-scale franchises.',
    features: ['Unlimited Registers', 'Dedicated Account Manager', 'Custom Workflows & Reporting', 'On-Premise Server Option', 'On-site Training'],
    isPopular: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-4">
            Transparent, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Premium Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground">Invest in the infrastructure your business deserves.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                tier.isPopular 
                  ? 'bg-[#130D2B] text-white shadow-2xl shadow-primary/20 scale-105 z-10 border border-primary/30' 
                  : 'bg-card text-foreground border border-border shadow-lg'
              }`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-lg">
                  Most Popular
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-2 ${tier.isPopular ? 'text-white' : ''}`}>{tier.name}</h3>
              <p className={`text-sm mb-6 ${tier.isPopular ? 'text-[#E9D5FF]' : 'text-muted-foreground'}`}>{tier.desc}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className={`text-sm ${tier.isPopular ? 'text-[#E9D5FF]' : 'text-muted-foreground'}`}>{tier.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 shrink-0 ${tier.isPopular ? 'text-accent' : 'text-primary'}`} />
                    <span className={`text-sm ${tier.isPopular ? 'text-[#E9D5FF]' : ''}`}>{f}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className={`w-full h-12 text-lg ${
                  tier.isPopular 
                    ? 'bg-gradient-to-r from-primary to-accent hover:opacity-90 border-0 text-white' 
                    : 'bg-background hover:bg-muted text-foreground border border-border'
                }`}
              >
                {tier.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
