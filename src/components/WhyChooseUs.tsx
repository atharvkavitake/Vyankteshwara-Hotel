"use client";

import { motion, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function WhyChooseUs() {
  // Helper to dynamically match string names to Lucide icon components
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[iconName];
    if (!IconComponent) return <Icons.HelpCircle size={24} />;
    return <IconComponent size={24} />;
  };

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  return (
    <section id="why-us" className="py-24 bg-cream-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-maroon font-semibold uppercase tracking-widest text-xs sm:text-sm font-serif block mb-2">
            Why Dine With Us
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-gray mb-4">
            Our Commitments To You
          </h2>
          <p className="text-dark-gray/70 text-sm sm:text-base font-light">
            We don&apos;t just serve food; we serve experiences. Every plate leaves our kitchen with the promise of high culinary standard, hygiene, and value.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {restaurantConfig.features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-cream rounded-2xl p-8 border border-gold/15 shadow-md hover:shadow-xl hover:border-gold/35 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Gold gradient accent at top */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold to-gold-light opacity-60 group-hover:opacity-100 transition-opacity" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-maroon/5 flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-gold transition-all duration-300 mb-6">
                {renderIcon(feature.icon)}
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-xl font-bold text-dark-gray mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-dark-gray/70 leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Extra Marathi Slogan Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-maroon-dark to-maroon text-white p-8 rounded-2xl border border-gold/30 text-center shadow-lg max-w-4xl mx-auto"
        >
          <h3 className="font-serif text-2xl sm:text-3xl text-gold font-bold mb-2">
            एकदा खाल तर पुन्हा याल!
          </h3>
          <p className="text-xs sm:text-sm text-cream/80 max-w-xl mx-auto font-light">
            Once you experience our flavors, you&apos;ll keep returning. Taste the trust and hygiene of Vyankteshwara Hotel in Rajarampuri, Kolhapur.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
