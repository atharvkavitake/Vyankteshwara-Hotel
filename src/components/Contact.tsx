"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { restaurantConfig } from "@/config/restaurant";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: "", phone: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-cream-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-maroon font-semibold uppercase tracking-widest text-xs sm:text-sm font-serif block mb-2">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-dark-gray mb-4">
            Visit Or Contact Us
          </h2>
          <p className="text-dark-gray/70 text-sm sm:text-base font-light">
            Craving fresh Chinese? Head over to Rajarampuri, call us directly, or send us a query below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact info & Maps */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-cream rounded-2xl p-8 border border-gold/15 shadow-md space-y-6">
              <h3 className="font-serif text-2xl font-bold text-dark-gray border-b border-gold/10 pb-4">
                Location Details
              </h3>

              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-maroon/5 flex items-center justify-center text-maroon mt-1">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-dark-gray text-sm">
                    Our Address
                  </h4>
                  <p className="text-xs text-dark-gray/70 mt-1 leading-relaxed">
                    {restaurantConfig.address}
                  </p>
                  <p className="text-xs text-maroon font-serif font-medium mt-1">
                    {restaurantConfig.addressMarathi}
                  </p>
                </div>
              </div>

              {/* Phone & Call */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-maroon/5 flex items-center justify-center text-maroon mt-1">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-dark-gray text-sm">
                    Phone Numbers
                  </h4>
                  <p className="text-xs text-dark-gray/70 mt-1">
                    Order / Reservations: {restaurantConfig.phone}
                  </p>
                  <a
                    href={`tel:${restaurantConfig.phoneRaw}`}
                    className="text-xs text-gold hover:text-gold-dark font-semibold mt-1 inline-block transition-colors"
                  >
                    Click to Call Now
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-maroon/5 flex items-center justify-center text-maroon mt-1">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-dark-gray text-sm">
                    Opening Hours
                  </h4>
                  <p className="text-xs text-dark-gray/70 mt-1">
                    {restaurantConfig.openingHours}
                  </p>
                  <p className="text-xs text-maroon font-serif font-medium mt-1">
                    {restaurantConfig.openingHoursMarathi}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="rounded-2xl overflow-hidden border border-gold/15 shadow-md aspect-video w-full relative bg-dark-gray">
              <iframe
                title="Vyankteshwara Hotel Location Map"
                src={restaurantConfig.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-cream rounded-2xl p-8 border border-gold/15 shadow-md h-full flex flex-col justify-center relative overflow-hidden">
              {/* Golden side line decorator */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold to-gold-light" />

              <h3 className="font-serif text-2xl font-bold text-dark-gray mb-2">
                Send Us A Message
              </h3>
              <p className="text-xs text-dark-gray/60 mb-8 font-light">
                Have custom inquiries or feedback? Fill up this form and we will review it.
              </p>

              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase text-dark-gray/70 mb-2 tracking-wider">
                        Full Name <span className="text-maroon">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Rahul Patil"
                        className="w-full bg-cream-dark border border-gold/15 focus:border-gold rounded-xl px-4 py-3 text-sm text-dark-gray outline-none transition-colors font-sans"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase text-dark-gray/70 mb-2 tracking-wider">
                        Phone Number <span className="text-maroon">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 94xxx xxxxx"
                        className="w-full bg-cream-dark border border-gold/15 focus:border-gold rounded-xl px-4 py-3 text-sm text-dark-gray outline-none transition-colors font-sans"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold uppercase text-dark-gray/70 mb-2 tracking-wider">
                        Your Message / Special Requests
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us what you would like to know..."
                        className="w-full bg-cream-dark border border-gold/15 focus:border-gold rounded-xl px-4 py-3 text-sm text-dark-gray outline-none transition-colors font-sans resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-maroon to-maroon-light border border-gold/30 hover:border-gold text-white hover:text-gold font-semibold uppercase py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-600 mb-2 border border-green-200">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="font-serif text-2xl font-bold text-dark-gray">
                      Thank You!
                    </h4>
                    <p className="text-sm text-dark-gray/70 max-w-sm mx-auto leading-relaxed font-light">
                      Your message was successfully received. We will contact you at your phone number ({restaurantConfig.phone}) as soon as possible.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="text-xs text-maroon hover:text-gold font-semibold uppercase tracking-wider underline cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
