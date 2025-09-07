import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparklesText } from './ui/sparkles-text';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  // -------- Background slideshow (zoom 10s; crossfade starts at 8s) ----------
  const IMAGES = [
    'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    'https://images.pexels.com/photos/305566/pexels-photo-305566.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
  ];

  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    // Trigger next slide every 8s so we get a 2s overlap (crossfade) before the next tick.
    const id = setInterval(() => {
      setBgIndex((i) => (i + 1) % IMAGES.length);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background: zooming slideshow */}
      <div className="absolute inset-0">
        {/* NOTE: remove mode="wait" so entering and exiting images overlap for crossfade */}
        <AnimatePresence>
          <motion.img
            key={IMAGES[bgIndex]}
            src={IMAGES[bgIndex]}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: 1,
              scale: 1.08, // slow zoom
            }}
            exit={{
              opacity: 0, // fade only at the end (during overlap)
            }}
            transition={{
              // Zoom runs for ~10s total
              scale: { duration: 10, ease: 'easeOut' },
              // Enter fade is quick
              opacity: { duration: 0.35, ease: 'easeOut' }
            }}
            // Make the exit fade last ~2s to cover the 8s->10s window
            style={{ zIndex: 0 }}
          />
        </AnimatePresence>

        {/* Teal contrast overlay + subtle vignette for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/75 via-teal-900/60 to-teal-800/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4 sm:space-y-6"
        >
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl font-medium text-teal-200 drop-shadow-sm px-2"
          >
            Your Smile, Our Passion
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight drop-shadow px-2"
          >
            Experience First-Class
            <br />
            <SparklesText
              text="Dental Care"
              className="mt-1 sm:mt-2 inline-block text-3xl sm:text-4xl md:text-6xl lg:text-7xl"
              colors={{ first: '#FFFFFF', second: '#19B9D4' }} // white + teal stars
              sparklesCount={14}
            />
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-white/90 drop-shadow-sm px-4"
          >
            Comprehensive general, cosmetic, and restorative dentistry services
            in a comfortable, modern environment
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-6 sm:pt-8 px-4"
          >
            <motion.a
              href="https://wa.me/601163003028"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-heading font-semibold text-base sm:text-lg hover:bg-teal-600 hover:shadow-2xl hover:shadow-teal-500/25 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 w-full sm:w-auto text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book a Consultation
            </motion.a>

            <motion.a
              href="#services"
              className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-heading font-semibold text-base sm:text-lg hover:bg-white hover:text-teal-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-auto text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Services
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
