"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Flame, Heart, Sparkles } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-10 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-maroon/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Premium Images Collage */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main Image Frame with Gold Border */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/20 aspect-[4/3] max-w-lg mx-auto bg-dark-gray">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/gallery1.jpg')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-gray/60 to-transparent" />
              </div>

              {/* Smaller overlapping absolute card */}
              <div className="absolute -bottom-8 -right-4 bg-maroon text-white p-6 rounded-xl shadow-xl max-w-[240px] border border-gold/30 hidden sm:block">
                <span className="text-gold font-serif text-3xl font-bold block mb-1">
                  100%
                </span>
                <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold-light mb-1">
                  Hygienic Kitchen
                </h4>
                <p className="text-xs text-cream/80 leading-relaxed font-light">
                  {restaurantConfig.marathiHighlights[2]} {/* स्वच्छता, चव आणि उत्तम सेवा. */}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Text & Features */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-maroon font-semibold uppercase tracking-widest text-xs sm:text-sm font-serif block mb-2">
                Our Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-gray mb-6 leading-tight">
                Authentic Flavors, <br />
                <span className="text-maroon">Lovingly Crafted</span>
              </h2>

              <p className="text-dark-gray/80 text-base sm:text-lg mb-8 leading-relaxed font-light">
                For years, **{restaurantConfig.name}** has been the hallmark of delicious Chinese cuisine in Rajarampuri, Kolhapur. We believe that great dining starts with honesty. That is why our kitchen uses only fresh, locally sourced ingredients and authentic seasonings, avoiding excessive artificial additives.
              </p>

              {/* Highlights Bullet List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-maroon">
                    <Flame size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-dark-gray text-sm">
                      Authentic Chinese Taste
                    </h4>
                    <p className="text-xs text-dark-gray/60 mt-0.5">
                      Expert wok tossing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-maroon">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-dark-gray text-sm">
                      Strict Cleanliness
                    </h4>
                    <p className="text-xs text-dark-gray/60 mt-0.5">
                      Regularly audited.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-maroon">
                    <Heart size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-dark-gray text-sm">
                      Family Friendly
                    </h4>
                    <p className="text-xs text-dark-gray/60 mt-0.5">
                      Welcoming to all.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-maroon">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-dark-gray text-sm">
                      Affordable Luxury
                    </h4>
                    <p className="text-xs text-dark-gray/60 mt-0.5">
                      Tasty and budget-friendly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Marathi Blockquote */}
              <div className="border-l-4 border-gold pl-4 py-2 bg-cream-dark/50 rounded-r-lg">
                <p className="font-serif italic text-dark-gray/90 text-sm sm:text-base font-semibold leading-relaxed">
                  &ldquo;{restaurantConfig.marathiHighlights[3]}&rdquo;
                </p>
                <span className="text-xs text-maroon font-medium uppercase tracking-wider block mt-1">
                  — हॉटेल व्यंकटेश्वरा, राजारामपुरी
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
