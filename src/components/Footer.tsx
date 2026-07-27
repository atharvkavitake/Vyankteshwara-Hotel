"use client";

import { MapPin, Phone, Clock, MessageSquare } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Menu", href: "#menu" },
    { name: "Why Us", href: "#why-us" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-dark-gray border-t border-gold/15 text-cream relative overflow-hidden font-sans">
      {/* Decorative vectors */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-maroon/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-tight text-gold">
                {restaurantConfig.name}
              </span>
              <span className="text-xs text-white/60 font-serif font-medium tracking-wide">
                {restaurantConfig.nameMarathi}
              </span>
            </div>
            <p className="text-sm text-cream/70 leading-relaxed font-light max-w-sm">
              Serving the finest fusion of authentic Chinese recipes and bold Indian flavors. A trusted name for hygiene, quality, and rich taste in the heart of Rajarampuri, Kolhapur.
            </p>
            <div className="flex gap-4">
              <a
                href={restaurantConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageSquare size={18} />
              </a>
              <a
                href={`tel:${restaurantConfig.phoneRaw}`}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-300"
                aria-label="Call Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="font-serif text-lg font-semibold text-gold tracking-wide border-b border-white/10 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 hover:text-gold transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="font-serif text-lg font-semibold text-gold tracking-wide border-b border-white/10 pb-2">
              Contact & Hours
            </h4>
            <ul className="space-y-4">
              {/* Address */}
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-cream/80">{restaurantConfig.address}</p>
                  <p className="text-xs text-white/50 italic mt-0.5">{restaurantConfig.addressMarathi}</p>
                </div>
              </li>

              {/* Phone */}
              <li className="flex gap-3 items-center">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <span className="text-sm text-cream/80">{restaurantConfig.phone}</span>
              </li>

              {/* Opening Hours */}
              <li className="flex gap-3 items-start">
                <Clock size={16} className="text-gold mt-1 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-cream/80">{restaurantConfig.openingHours}</p>
                  <p className="text-xs text-white/50 italic mt-0.5">{restaurantConfig.openingHoursMarathi}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/5 py-6 bg-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs text-white/40">
            &copy; {currentYear} {restaurantConfig.name}. All Rights Reserved.
          </p>
          <p className="text-xs text-white/40 flex items-center gap-1">
            <span>Designed for Vyankteshwara Hotel, Rajarampuri, Kolhapur</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
