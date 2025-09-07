import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const LocationContact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-ink mb-4 sm:mb-6 px-4">
            Find Us
          </h2>
          <p className="text-base sm:text-lg text-ink/70 max-w-2xl mx-auto px-4">
            Conveniently located in USJ 9, Subang Jaya with easy parking and accessibility
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-ink mb-4 sm:mb-6 text-center lg:text-left">Get in Touch</h3>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                  required
                />
                
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={contactForm.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                  required
                />
                
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={contactForm.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                />
                
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={contactForm.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 resize-none text-sm sm:text-base"
                  required
                />
                
                <motion.button
                  type="submit"
                  className="w-full bg-teal-700 text-white py-2.5 sm:py-3 rounded-xl font-heading font-semibold text-sm sm:text-base hover:bg-teal-600 hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Map and Contact Info */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Google Maps Embed */}
            <div className="bg-gray-25 rounded-xl overflow-hidden shadow-lg">
              <div className="h-48 sm:h-64 bg-gray-200 flex items-center justify-center">
                <div className="text-center text-ink/60">
                  <MapPin className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2" />
                  <p className="font-medium text-sm sm:text-base">No.16-1, Jalan USJ 9/5T</p>
                  <p className="text-xs sm:text-sm">47620 Subang Jaya, Selangor</p>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg space-y-3 sm:space-y-4">
              <h4 className="font-heading font-semibold text-base sm:text-lg text-ink mb-3 sm:mb-4 text-center lg:text-left">Contact Details</h4>
              
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-700 flex-shrink-0" />
                  <div className="text-sm sm:text-base text-ink/80">
                    <div>No.16-1, Jalan USJ 9/5T</div>
                    <div>47620 Subang Jaya, Selangor</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-teal-700 flex-shrink-0" />
                  <a href="tel:+60380813031" className="text-sm sm:text-base text-ink/80 hover:text-teal-700">
                    03-8081 3031
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-teal-700 flex-shrink-0" />
                  <a href="https://wa.me/601163003028" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base text-ink/80 hover:text-teal-700">
                    WhatsApp: 011-6300 3028
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-teal-700 flex-shrink-0" />
                  <a href="mailto:muliadentalhq@gmail.com" className="text-sm sm:text-base text-ink/80 hover:text-teal-700">
                    muliadentalhq@gmail.com
                  </a>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-700 flex-shrink-0 mt-0.5" />
                  <div className="text-sm sm:text-base text-ink/80">
                    <div>Mon–Fri: 10:00–18:00</div>
                    <div>Sat: 10:00–16:00</div>
                    <div>Sun: By appointment</div>
                    <div className="text-xs sm:text-sm text-ink/60 mt-1">*Subject to change</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Icons */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <motion.div
                className="bg-sky-50 p-3 sm:p-4 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all duration-300 group"
                whileHover={{ y: -2 }}
              >
                <a href="tel:+60380813031">
                  <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-teal-700 mx-auto mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <div className="text-xs sm:text-sm font-medium text-ink">Phone</div>
                <div className="text-xs text-ink/70 hidden sm:block">03-8081 3031</div>
              </motion.div>
              
              <motion.div
                className="bg-sky-50 p-3 sm:p-4 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all duration-300 group"
                whileHover={{ y: -2 }}
              >
                <a href="mailto:muliadentalhq@gmail.com">
                  <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-teal-700 mx-auto mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <div className="text-xs sm:text-sm font-medium text-ink">Email</div>
                <div className="text-xs text-ink/70 hidden sm:block">muliadentalhq@gmail.com</div>
              </motion.div>
              
              <motion.div
                className="bg-sky-50 p-3 sm:p-4 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all duration-300 group"
                whileHover={{ y: -2 }}
              >
                <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-teal-700 mx-auto mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-xs sm:text-sm font-medium text-ink">Address</div>
                <div className="text-xs text-ink/70 hidden sm:block">USJ 9, Subang Jaya</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationContact;