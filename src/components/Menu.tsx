"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import { menuCategories, restaurantConfig } from "@/config/restaurant";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const orderUrl = restaurantConfig.links.swiggy || restaurantConfig.links.zomato;
  const platformName = restaurantConfig.links.swiggy ? "Swiggy" : "Zomato";

  const selectedCategory = menuCategories.find(
    (category) => category.id === activeCategory
  );

  return (
    <section id="menu" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-maroon font-semibold uppercase tracking-widest text-xs sm:text-sm font-serif block mb-2">
            Signature Flavors
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-gray mb-4">
            Explore Our Menu
          </h2>
          <p className="text-dark-gray/70 text-sm sm:text-base font-light">
            Sizzling woks, rich sauces, and premium chicken & egg preparations. Tap on categories below to view dishes.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-16">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wider font-sans transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-maroon text-gold border-2 border-gold shadow-lg"
                  : "bg-cream-dark border-2 border-gold/10 hover:border-gold/30 text-dark-gray/80 hover:text-maroon"
              }`}
            >
              <span className="block">{category.name}</span>
              <span className="block text-[9px] font-normal opacity-85 font-serif">
                {category.nameMarathi}
              </span>
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {selectedCategory?.items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-cream-dark rounded-2xl overflow-hidden border border-gold/10 shadow-lg hover:shadow-xl hover:border-gold/30 transition-all duration-300 flex flex-col h-full group"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-dark-gray">
                  {/* Popular Badge */}
                  {item.isPopular && (
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-1 bg-gradient-to-r from-gold to-gold-light text-maroon-dark text-[10px] font-bold uppercase px-3 py-1.5 rounded-full shadow-md">
                      <Star size={10} className="fill-maroon-dark" />
                      <span>Best Seller</span>
                    </div>
                  )}

                  {/* Veg / Non-Veg Indicator */}
                  <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm border border-gold/20 p-1.5 rounded-md flex items-center justify-center">
                    <span className={`w-3.5 h-3.5 border-2 ${
                      item.isVeg ? "border-green-600" : item.isEgg ? "border-yellow-600" : "border-red-600"
                    } flex items-center justify-center rounded`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        item.isVeg ? "bg-green-600" : item.isEgg ? "bg-yellow-600" : "bg-red-600"
                      }`} />
                    </span>
                  </div>

                  {/* Dynamic Gradient Fallback + Next Image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-gray/80 via-transparent to-transparent z-[1]" />
                  
                  {/* Next.js Image component */}
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-w-768px) 100vw, 33vw"
                    priority={false}
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    // If image is missing, show stylized default
                    onError={(e) => {
                      // We can replace the source with a nice default gradient style
                      (e.target as HTMLImageElement).src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='100%' height='100%' fill='%231a1a1a'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Playfair Display, serif' font-size='24' fill='%23D4AF37'>Vyankteshwara Chinese</text></svg>";
                    }}
                  />
                </div>

                {/* Info Content Section */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Title & Marathi translation */}
                  <div className="mb-2">
                    <h3 className="font-serif text-xl font-bold text-dark-gray flex justify-between items-start">
                      <span>{item.name}</span>
                    </h3>
                    <span className="text-xs text-maroon font-serif font-medium">
                      {item.nameMarathi}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-dark-gray/70 leading-relaxed font-light mb-6 flex-grow">
                    {item.description}
                  </p>

                  {/* Prices & Order button */}
                  <div className="border-t border-gold/10 pt-4 mt-auto flex items-center justify-between">
                    <div>
                      {item.priceHalf ? (
                        <div className="space-y-0.5">
                          <span className="text-xs text-dark-gray/60 block">Price (H / F)</span>
                          <span className="text-sm font-bold text-dark-gray font-sans">
                            ₹{item.priceHalf} <span className="text-gold">/</span> ₹{item.priceFull}
                          </span>
                        </div>
                      ) : (
                        <div className="space-y-0.5">
                          <span className="text-xs text-dark-gray/60 block">Price</span>
                          <span className="text-base font-bold text-dark-gray font-sans">
                            ₹{item.priceFull}
                          </span>
                        </div>
                      )}
                    </div>

                    <a
                      href={orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 bg-gradient-to-r from-maroon to-maroon-light border border-gold/30 hover:border-gold text-white hover:text-gold text-xs font-semibold px-4 py-2.5 rounded-full hover:scale-105 transition-all duration-300"
                    >
                      <ShoppingBag size={12} />
                      <span>Order on {platformName}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
