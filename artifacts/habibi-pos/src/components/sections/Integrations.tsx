import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap, ShoppingCart, Truck, Calculator, MessageCircle,
  CreditCard, BarChart2, Wifi
} from 'lucide-react';

const row1 = [
  { name: 'Talabat', color: '#FF5A00' },
  { name: 'Deliveroo', color: '#00CCBC' },
  { name: 'Noon Food', color: '#F5C518' },
  { name: 'Network Intl', color: '#003087' },
  { name: 'Stripe', color: '#635BFF' },
  { name: 'Telr', color: '#E8344E' },
  { name: 'Apple Pay', color: '#555' },
  { name: 'Google Pay', color: '#4285F4' },
  { name: 'PayTabs', color: '#15B67D' },
  { name: 'Visa', color: '#1A1F71' },
];

const row2 = [
  { name: 'Mastercard', color: '#EB001B' },
  { name: 'Zoho Books', color: '#E42527' },
  { name: 'QuickBooks', color: '#2CA01C' },
  { name: 'Xero', color: '#13B5EA' },
  { name: 'Shopify', color: '#96BF48' },
  { name: 'WooCommerce', color: '#7F54B3' },
  { name: 'WhatsApp', color: '#25D366' },
  { name: 'Careem', color: '#3DBE7A' },
  { name: 'Oracle', color: '#F80000' },
  { name: 'SAP', color: '#0FAAFF' },
];

const categories = [
  { icon: CreditCard, title: 'Payment Gateways', desc: 'All major UAE payment providers including local and international gateways.', count: '12+' },
  { icon: Truck, title: 'Food Delivery', desc: 'Sync orders from Talabat, Deliveroo, Noon Food and more.', count: '6+' },
  { icon: Calculator, title: 'Accounting', desc: 'Auto-push sales data to Zoho Books, QuickBooks, Xero.', count: '5+' },
  { icon: ShoppingCart, title: 'E-Commerce', desc: 'Connect Shopify or WooCommerce for unified inventory.', count: '4+' },
  { icon: MessageCircle, title: 'CRM & Messaging', desc: 'WhatsApp Business, SMS, and email loyalty comms.', count: '8+' },
  { icon: BarChart2, title: 'Analytics & BI', desc: 'Export rich datasets to your BI platform of choice.', count: '3+' },
  { icon: Wifi, title: 'Hardware', desc: 'Compatible with leading printers, drawers, and terminals.', count: '20+' },
  { icon: Zap, title: 'Open API', desc: 'Build custom integrations with our fully documented REST API.', count: '∞' },
];

function MarqueeRow({ items, reverse = false }: { items: typeof row1; reverse?: boolean }) {
  const tripled = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden py-2.5">
      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: reverse ? ['-33.33%', '0%'] : ['0%', '-33.33%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {tripled.map((item, i) => (
          <div
            key={i}
            className="flex-shrink-0 px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl border border-white/10 backdrop-blur-sm flex items-center gap-2 min-w-[120px] sm:min-w-[140px] justify-center"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
            <span className="text-white/75 font-semibold text-xs sm:text-sm whitespace-nowrap">{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

export function Integrations() {
  return (
    <section id="integrations" className="overflow-hidden">
      {/* Dark marquee band */}
      <div className="bg-[#0D0A1E] py-10 sm:py-12 lg:py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 text-[#E9D5FF] text-sm font-medium mb-4"
          >
            <Zap className="w-3.5 h-3.5 mr-1.5" />
            Ecosystem &amp; Integrations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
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
            className="text-[#E9D5FF]/70 max-w-2xl mx-auto text-base sm:text-lg"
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
      <div className="bg-background py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
          >
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.18 } }}
                className="group relative bg-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-border/50 cursor-default overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left pointer-events-none" />
                <div className="relative z-10">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent transition-all duration-300">
                    <cat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-bold text-foreground mb-1 sm:mb-1.5 text-sm sm:text-base">{cat.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2 sm:mb-3 hidden sm:block">{cat.desc}</p>
                  <span className="text-xs font-semibold text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full">
                    {cat.count} integrations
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
