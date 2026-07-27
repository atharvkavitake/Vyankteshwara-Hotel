"use client";

import { motion, Variants } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function Reviews() {
  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80 },
    },
  };

  return (
    <section id="reviews" className="py-24 bg-cream relative">
      {/* Decorative ambient backgrounds */}
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-gold/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-maroon font-semibold uppercase tracking-widest text-xs sm:text-sm font-serif block mb-2">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-gray mb-4">
            What Our Customers Say
          </h2>
          <p className="text-dark-gray/70 text-sm sm:text-base font-light">
            Real feedback from local residents, guides, and regular diners who love our authentic Chinese preparations.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {restaurantConfig.reviews.map((review) => (
            <motion.div
              key={review.name}
              variants={cardVariants}
              className="bg-cream-dark rounded-2xl p-8 border border-gold/10 shadow-md relative group hover:border-gold/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-8 text-gold/20 w-12 h-12 pointer-events-none" />

              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      i < review.rating
                        ? "fill-gold text-gold"
                        : "text-dark-gray/20"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-dark-gray/80 text-sm leading-relaxed mb-6 font-light italic">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Reviewer Details */}
              <div className="flex items-center gap-4">
                {/* Initials Circle */}
                <div className="w-12 h-12 rounded-full bg-maroon border border-gold/40 flex items-center justify-center text-gold font-serif font-bold text-sm shadow-inner">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-dark-gray text-base">
                    {review.name}
                  </h4>
                  <span className="text-xs text-maroon font-medium uppercase tracking-wider">
                    {review.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
