"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";
import { restaurantConfig } from "@/config/restaurant";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Why Us", href: "#why-us" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav py-3 shadow-lg" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo and Marathi Subtext */}
          <div className="flex flex-col">
            <a href="#home" className="flex items-baseline space-x-1 group">
              <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-gold transition-colors duration-300">
                {restaurantConfig.name}
              </span>
            </a>
            <span className="text-[10px] text-gold font-medium tracking-wider -mt-1 font-serif uppercase">
              {restaurantConfig.nameMarathi}
            </span>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex space-x-4 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/90 hover:text-gold transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
              >
                {link.name}
              </a>
            ))}
            <ThemeToggle />
            <a
              href={`tel:${restaurantConfig.phoneRaw}`}
              className="flex items-center gap-2 bg-gradient-to-r from-maroon to-maroon-light border border-gold/30 hover:border-gold text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-gold/20 hover:scale-105 transition-all duration-300"
            >
              <Phone size={14} className="text-gold" />
              <span>Call Now</span>
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gold p-2 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-nav border-t border-gold/10"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-white hover:bg-maroon/20 hover:text-gold transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3">
                <a
                  href={`tel:${restaurantConfig.phoneRaw}`}
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-maroon to-maroon-light border border-gold/30 hover:border-gold text-white px-5 py-3 rounded-full text-sm font-semibold uppercase tracking-wider shadow-md"
                >
                  <Phone size={16} className="text-gold" />
                  <span>Call Now ({restaurantConfig.phone})</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
