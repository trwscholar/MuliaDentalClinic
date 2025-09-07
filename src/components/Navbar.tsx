import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, Sparkles, ShieldCheck, Smile } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);          // desktop dropdown
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false); // mobile expand

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menu items (kept simple)
  const menuItems: { label: string; href: string }[] = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    // Services handled specially to show dropdown on desktop
    { label: 'Contact Us', href: '#contact' },
  ];

  // Services in dropdown
  const services = [
    { label: 'Dental Check-Up', href: '#services', icon: Calendar },
    { label: 'Scaling & Polishing', href: '#services', icon: Sparkles },
    { label: 'Tooth Fillings', href: '#services', icon: ShieldCheck },
    { label: 'Teeth Whitening', href: '#services', icon: Smile },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-teal-800 shadow-lg backdrop-blur-md' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
            <img
              src="/mulialogo.png"
              alt="MuliaDental logo"
              className="h-8 w-auto select-none pointer-events-none"
              draggable={false}
            />
            <span className="text-white font-heading font-bold text-xl">Mulia Dental</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Home / About */}
            {menuItems.slice(0, 2).map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="text-white hover:text-teal-500 transition-colors duration-300 relative group"
                whileHover={{ scale: 1.05 }}
              >
                {item.label}
                <span className="absolute inset-0 rounded-md bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></span>
              </motion.a>
            ))}

            {/* Services (desktop dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className="text-white hover:text-teal-500 transition-colors duration-300 relative group px-1 py-2"
                aria-haspopup="true"
                aria-expanded={isServicesOpen}
              >
                Services
                <span className="absolute inset-0 rounded-md bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></span>
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden"
                  >
                    <div className="grid gap-1 p-2">
                      {services.map((s) => {
                        const Icon = s.icon;
                        return (
                          <a
                            key={s.label}
                            href={s.href}
                            className="group flex items-center gap-3 px-3 py-2 rounded-xl text-ink hover:bg-gray-100 transition-colors"
                          >
                            <span className="p-2 rounded-lg bg-teal-50 text-teal-700 group-hover:shadow">
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="text-sm font-medium">{s.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Contact Us */}
            <motion.a
              href="#contact"
              className="text-white hover:text-teal-500 transition-colors duration-300 relative group"
              whileHover={{ scale: 1.05 }}
            >
              Contact Us
              <span className="absolute inset-0 rounded-md bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></span>
            </motion.a>

            {/* Book Now Button */}
            <motion.button
              onClick={() => window.open('https://wa.me/601163003028', '_blank')}
              className="ml-2 bg-white text-teal-700 px-6 py-2 rounded-xl font-medium hover:bg-gray-100 hover:shadow-lg hover:shadow-white/25 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Now
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 bg-teal-800 rounded-b-lg">
                <a
                  href="#home"
                  className="block text-white hover:text-teal-500 px-3 py-2 transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="block text-white hover:text-teal-500 px-3 py-2 transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </a>

                {/* Mobile Services expandable */}
                <button
                  className="w-full flex items-center justify-between text-left text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                  onClick={() => setIsMobileServicesOpen((v) => !v)}
                  aria-expanded={isMobileServicesOpen}
                >
                  <span>Services</span>
                  <span className={`transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`}>▾</span>
                </button>
                <AnimatePresence>
                  {isMobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="pl-3"
                    >
                      {services.map((s) => {
                        const Icon = s.icon;
                        return (
                          <a
                            key={s.label}
                            href={s.href}
                            className="flex items-center gap-2 text-white/90 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              setIsMobileServicesOpen(false);
                            }}
                          >
                            <Icon className="w-4 h-4" />
                            {s.label}
                          </a>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                <a
                  href="#contact"
                  className="block text-white hover:text-teal-500 px-3 py-2 transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact Us
                </a>

                <button 
                  onClick={() => window.open('https://wa.me/601163003028', '_blank')}
                  className="w-full bg-white text-teal-700 px-6 py-2 rounded-xl font-medium hover:bg-gray-100 transition-colors duration-300 mt-4"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
