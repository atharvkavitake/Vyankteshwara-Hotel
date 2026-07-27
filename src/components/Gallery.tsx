"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex + 1) % restaurantConfig.gallery.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(
      (activeImageIndex - 1 + restaurantConfig.gallery.length) %
        restaurantConfig.gallery.length
    );
  };

  return (
    <section id="gallery" className="py-24 bg-cream-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-maroon font-semibold uppercase tracking-widest text-xs sm:text-sm font-serif block mb-2">
            Visual Feast
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-gray mb-4">
            Gallery Showcase
          </h2>
          <p className="text-dark-gray/70 text-sm sm:text-base font-light">
            Glimpses of our authentic woks, preparation styles, and dishes cooked fresh every day.
          </p>
        </div>

        {/* Masonry / Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurantConfig.gallery.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => openLightbox(index)}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-gold/15 cursor-pointer group bg-dark-gray"
            >
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-maroon-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col items-center justify-center p-4">
                <Maximize2 className="text-gold mb-2 w-8 h-8 scale-90 group-hover:scale-100 transition-transform duration-300" />
                <h3 className="font-serif text-white font-semibold text-lg text-center">
                  {item.title}
                </h3>
                <span className="text-[10px] text-gold uppercase tracking-widest mt-1">
                  View Large
                </span>
              </div>

              {/* Dish Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-w-768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='100%' height='100%' fill='%231a1a1a'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Playfair Display, serif' font-size='20' fill='%23D4AF37'>Vyankteshwara Gallery</text></svg>";
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-dark-gray/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-gold transition-colors p-2"
              aria-label="Close Lightbox"
            >
              <X size={32} />
            </button>

            {/* Slider container */}
            <div className="relative max-w-4xl w-full aspect-[4/3] flex items-center justify-center">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-maroon/80 border border-gold/30 hover:border-gold hover:bg-maroon hover:scale-105 text-white p-3 rounded-full z-10 transition-all focus:outline-none"
                aria-label="Previous Image"
              >
                <ChevronLeft size={24} className="text-gold" />
              </button>

              {/* Active Image */}
              <motion.div
                key={activeImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full rounded-xl overflow-hidden border border-gold/20 shadow-2xl bg-dark-gray"
              >
                <Image
                  src={restaurantConfig.gallery[activeImageIndex].image}
                  alt={restaurantConfig.gallery[activeImageIndex].title}
                  fill
                  className="object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='100%' height='100%' fill='%231a1a1a'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Playfair Display, serif' font-size='24' fill='%23D4AF37'>Vyankteshwara Hotel</text></svg>";
                  }}
                />
                
                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-gray to-transparent p-6 pt-12">
                  <h3 className="font-serif text-white text-xl font-semibold text-center text-gold">
                    {restaurantConfig.gallery[activeImageIndex].title}
                  </h3>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-maroon/80 border border-gold/30 hover:border-gold hover:bg-maroon hover:scale-105 text-white p-3 rounded-full z-10 transition-all focus:outline-none"
                aria-label="Next Image"
              >
                <ChevronRight size={24} className="text-gold" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
