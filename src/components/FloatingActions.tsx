"use client";

import { useState, useEffect } from "react";
import { Phone, MessageSquare, ShoppingBag, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { restaurantConfig } from "@/config/restaurant";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const swiggyUrl = restaurantConfig.links.swiggy;
  const zomatoUrl = restaurantConfig.links.zomato;
  const whatsappUrl = restaurantConfig.whatsapp;
  const phoneRaw = restaurantConfig.phoneRaw;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 font-sans">
      {/* Floating Action Menu Stack */}
      <AnimatePresence>
        {isVisible && (
          <div className="flex flex-col items-end gap-3">
            {/* Scroll to Top (only if not expanded or just general) */}
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="w-10 h-10 bg-dark-gray hover:bg-dark-gray/90 border border-gold/20 text-gold flex items-center justify-center rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp size={16} />
            </motion.button>

            {/* Quick Zomato Button */}
            {zomatoUrl && (
              <motion.a
                href={zomatoUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: 10 }}
                transition={{ delay: 0.1 }}
                className="w-12 h-12 bg-[#E23744] hover:bg-[#cb2c38] text-white flex items-center justify-center rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Order on Zomato"
              >
                {/* Custom Red Zomato Styled Bag */}
                <ShoppingBag size={20} />
              </motion.a>
            )}

            {/* Quick Swiggy Button (Only show if configured) */}
            {swiggyUrl && (
              <motion.a
                href={swiggyUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: 10 }}
                transition={{ delay: 0.2 }}
                className="w-12 h-12 bg-[#FC8019] hover:bg-[#e47012] text-white flex items-center justify-center rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Order on Swiggy"
              >
                <ShoppingBag size={20} />
              </motion.a>
            )}

            {/* Quick WhatsApp Button */}
            {whatsappUrl && (
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: 10 }}
                transition={{ delay: 0.3 }}
                className="w-12 h-12 bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
                title="Chat on WhatsApp"
              >
                <MessageSquare size={20} />
              </motion.a>
            )}

            {/* Quick Call Button */}
            <motion.a
              href={`tel:${phoneRaw}`}
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, y: 10 }}
              transition={{ delay: 0.4 }}
              className="w-12 h-12 bg-maroon hover:bg-maroon-light border border-gold/40 text-gold flex items-center justify-center rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
              title="Call Us"
            >
              <Phone size={20} />
            </motion.a>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
