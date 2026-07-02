import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap, ShoppingCart, Truck, Calculator, MessageCircle,
  CreditCard, BarChart2, Wifi
} from 'lucide-react';

const row1 = [
  { name: 'Talabat', color: '#FF5A00', bg: '#FFF0E8' },
  { name: 'Deliveroo', color: '#00CCBC', bg: '#E6FAF8' },
  { name: 'Noon Food', color: '#FEEE00', bg: '#FEFCE8', textColor: '#1a1a1a' },
  { name: 'Network Intl', color: '#003087', bg: '#E8EEFA' },
  { name: 'Stripe', color: '#635BFF', bg: '#EEEDFF' },
  { name: 'Telr', color: '#E8344E', bg: '#FEECEF' },
  { name: 'Apple Pay', color: '#000000', bg: '#F0F0F0' },
  { name: 'Google Pay', color: '#4285F4', bg: '#EBF2FF' },
  { name: 'PayTabs', color: '#15B67D', bg: '#E7FBF4' },
  { name: 'Visa', color: '#1A1F71', bg: '#EEEEF9' },
];

const row2 = [
  { name: 'Mastercard', color: '#EB001B', bg: '#FEEBEC' },
  { name: 'Zoho Books', color: '#E42527', bg: '#FEEBEC' },
  { name: 'QuickBooks', color: '#2CA01C', bg: '#E8F7E7' },
  { name: 'Xero', color: '#13B5EA', bg: '#E7F8FD' },
  { name: 'Shopify', color: '#96BF48', bg: '#F3F8EC' },
  { name: 'WooCommerce', color: '#7F54B3', bg: '#F2EDF9' },
  { name: 'WhatsApp', color: '#25D366', bg: '#E8FBF0' },
  { name: 'Careem', color: '#3DBE7A', bg: '#E8F9F1' },
  { name: 'Oracle', color: '#F80000', bg: '#FEE8E8' },
  { name: 'SAP', color: '#0FAAFF', bg: '#E8F7FF' },
];

const categories = [
  { icon: CreditCard, title: 'Payment Gateways', desc: 'All major UAE payment providers including local and international gateways.', count: '12+ integrations' },
  { icon: Truck, title: 'Food Delivery', desc: 'Sync orders directly from Talabat, Deliveroo, Noon Food and more.', count: '6+ platforms' },
  { icon: Calculator, title: 'Accounting', desc: 'Push sales data to Zoho Books, QuickBooks, Xero automatically.', count: '5+ tools' },
  { icon: ShoppingCart, title: 'E-Commerce', desc: 'Connect your Shopify or WooCommerce store for unified inventory.', count: '4+ platforms' },
  { icon: MessageCircle, title: 'CRM & Messaging', desc: 'WhatsApp Business, SMS, and email loyalty communication built in.', count: '8+ tools' },
  { icon: BarChart2, title: 'Analytics & BI', desc: 'Export rich datasets to your preferred business intelligence platform.', count: '3+ tools' },
  { icon: Wifi, title: 'Hardware', desc: 'Works with leading receipt printers, cash drawers, and card terminals.', count: '20+ devices' },
  { icon: Zap, title: 'Open API', desc: 'Build your own integrations with our fully documented REST API.', count: 'Unlimited' },
];

function MarqueeRow({ items, reverse = false }: { items: typeof row1; reverse?: boolean }) {
  const duplicated = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden py-3">
      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: reverse ? ['-33.33%', '0%'] : ['0%', '-33.33%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {duplicated.map((item, i) => (
          <div
            key={i}
            className="flex-shrink-0 px-6 py-3 rounded-2xl border border-white/10 backdrop-blur-sm flex items-center gap-2 min-w-[140px] justify-center"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          >
            <span
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ background: item.color }}
            />
            <span className="text-white/80 font-semibold text-sm whitespace-nowrap">{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Integrations() {
  return (
    <section id="integrations" className="py-0 overflow-hidden">
      {/* Marquee band */}
      <div className="bg-[#0D0A1E] py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 text-[#E9D5FF] text-sm font-medium mb-4"
          >
            <Zap className="w-3.5 h-3.5 mr-1.5" />
            Ecosystem & Integrations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Connects With{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E9D5FF] to-accent">
              Everything You Use
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#E9D5FF]/70 max-w-2xl mx-auto text-lg"
          >
            50+ native integrations with the UAE and GCC's most popular payment providers, delivery platforms, and business tools.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <MarqueeRow items={row1} />
          <MarqueeRow items={row2} reverse />
        </motion.div>
      </div>

      {/* Category grid */}
      <div className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative bg-card rounded-2xl p-6 border border-border/50 cursor-default overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent transition-all duration-300">
                    <cat.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-bold text-foreground mb-1.5">{cat.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{cat.desc}</p>
                  <span className="text-xs font-semibold text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full">
                    {cat.count}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
