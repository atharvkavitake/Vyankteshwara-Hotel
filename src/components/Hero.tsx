"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, ShoppingBag } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function Hero() {
  const orderUrl = restaurantConfig.links.swiggy || restaurantConfig.links.zomato;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-dark-gray overflow-hidden pt-16"
    >
      {/* Background Image with Dark Vignette */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 scale-105"
        style={{
          backgroundImage: `url('/images/hero.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-gray via-dark-gray/80 to-transparent z-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark/90 via-dark-gray/60 to-dark-gray/80 z-0" />

      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-maroon/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-8">
        {/* Localized Tagline Accent */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-maroon/80 border border-gold/40 px-4 py-1.5 rounded-full mb-6 shadow-lg"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="text-gold text-xs sm:text-sm font-medium tracking-wide uppercase font-serif">
            {restaurantConfig.marathiHighlights[5]} {/* राजारामपुरीतील विश्वासाचं नाव */}
          </span>
        </motion.div>

        {/* Restaurant Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-4 leading-none"
        >
          {restaurantConfig.name}
        </motion.h1>

        {/* Secondary Title (Marathi) */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-2xl sm:text-4xl text-gold font-semibold tracking-wide mb-6"
        >
          {restaurantConfig.taglineMarathi}
        </motion.h2>

        {/* Tagline / Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-xl text-cream/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          {restaurantConfig.tagline}. Discover a premium culinary experience of authentic Chinese flavors, crafted with fresh ingredients, clean cooking, and warm Kolhapuri hospitality.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {/* Order Online */}
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full sm:w-auto bg-gradient-to-r from-gold to-gold-light text-maroon-dark font-semibold px-8 py-4 rounded-full shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:scale-105 active:scale-95 transition-all duration-300 group"
          >
            <ShoppingBag size={18} />
            <span>Order Online</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>

          {/* View Menu */}
          <a
            href="#menu"
            className="flex items-center justify-center gap-2 w-full sm:w-auto bg-transparent border-2 border-white hover:border-gold hover:text-gold text-white font-semibold px-8 py-4 rounded-full hover:bg-white/5 transition-all duration-300"
          >
            <span>View Menu</span>
          </a>

          {/* Call Now */}
          <a
            href={`tel:${restaurantConfig.phoneRaw}`}
            className="flex items-center justify-center gap-2 w-full sm:w-auto bg-maroon/40 border border-maroon-light hover:border-gold text-white font-semibold px-8 py-4 rounded-full hover:bg-maroon/60 transition-all duration-300"
          >
            <Phone size={16} className="text-gold" />
            <span>Call Now</span>
          </a>
        </motion.div>
      </div>

      {/* Luxury Bottom Overlay Border */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent z-0" />
    </section>
  );
}
