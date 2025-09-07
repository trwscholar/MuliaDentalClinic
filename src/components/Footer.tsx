import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ];

  const quickLinks = [
    "About Us", "Our Team", "Careers", "Blog", "Privacy Policy"
  ];

  const services = [
    "General Dentistry", "Cosmetic Dentistry", "Orthodontics", 
    "Root Canal", "Teeth Whitening", "Emergency Care"
  ];

  return (
    <footer className="bg-teal-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* About Column */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-6 text-center sm:text-left"
          >
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <img
                src="/mulialogo.png"
                alt="Mulia Dental logo"
                className="h-6 sm:h-8 w-auto"
              />
              <span className="font-heading font-bold text-lg sm:text-xl">Mulia Dental</span>
            </div>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Your trusted partner for comprehensive dental care in Subang Jaya. We're committed to 
              helping you achieve and maintain optimal oral health with experienced professionals 
              and modern equipment.
            </p>
            <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-teal-500 hover:scale-110 transition-all duration-300 group"
                  whileHover={{ y: -2 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center sm:text-left"
          >
            <h3 className="font-heading font-semibold text-base sm:text-lg mb-4 sm:mb-6">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-sm sm:text-base text-white/80 hover:text-teal-500 transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center sm:text-left"
          >
            <h3 className="font-heading font-semibold text-base sm:text-lg mb-4 sm:mb-6">Services</h3>
            <ul className="space-y-2 sm:space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-sm sm:text-base text-white/80 hover:text-teal-500 transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center sm:text-left"
          >
            <h3 className="font-heading font-semibold text-base sm:text-lg mb-4 sm:mb-6">Contact Info</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start justify-center sm:justify-start space-x-3">
                <MapPin className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <span className="text-sm sm:text-base text-white/80">No.16-1, Jalan USJ 9/5T, 47620 Subang Jaya, Selangor</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start space-x-3">
                <Phone className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <span className="text-sm sm:text-base text-white/80">03-8081 3031</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start space-x-3">
                <Mail className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <span className="text-sm sm:text-base text-white/80">muliadentalhq@gmail.com</span>
              </div>
              <div className="flex items-start justify-center sm:justify-start space-x-3">
                <Clock className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <div className="text-sm sm:text-base text-white/80">
                  <div>Mon-Fri: 10:00-18:00</div>
                  <div>Sat: 10:00-16:00</div>
                  <div>Sun: By appointment</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/10 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center"
        >
          <p className="text-xs sm:text-sm text-white/70 px-4">
            © 2025 Klinik Pergigian Mulia Dental. All rights reserved. | 
            <a href="#" className="text-teal-500 hover:text-teal-400 ml-2">Privacy Policy</a> | 
            <a href="#" className="text-teal-500 hover:text-teal-400 ml-2">Terms of Service</a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;