import React from 'react';
import logo from '@assets/Habib_Soft_logo_1782982100147.png';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';

const productLinks = ['Features', 'Hardware', 'Integrations', 'Industries'];
const industryLinks = ['Restaurant', 'Retail', 'Salon & Spa', 'Hospitality'];
const companyLinks = ['About Us', 'Careers', 'Contact', 'Partners'];

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand column — full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <img src={logo} alt="Habibi Soft" className="h-7 sm:h-8 w-auto mb-4 sm:mb-5" />
            <p className="text-muted-foreground text-sm mb-5 max-w-xs leading-relaxed">
              The premium cloud POS software designed for the modern enterprise in Dubai and across the GCC.
            </p>

            {/* Contact info */}
            <div className="space-y-2 mb-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                Dubai, United Arab Emirates
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                info@habibisoft.com
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                +971 4 123 4567
              </div>
            </div>

            {/* Social icons */}
            <div className="flex space-x-3 text-muted-foreground">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-muted/60 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm sm:text-base">Product</h4>
            <ul className="space-y-2.5">
              {productLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm sm:text-base">Industries</h4>
            <ul className="space-y-2.5">
              {industryLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-sm sm:text-base">Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-muted-foreground">
          <p>&copy; 2025 Habibi Soft LLC. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
