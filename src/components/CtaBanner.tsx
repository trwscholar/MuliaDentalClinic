import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CtaBanner = () => {
  return (
    <section className="py-12 sm:py-20 bg-gradient-to-r from-teal-700 to-teal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6 sm:space-y-8"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4 sm:mb-6 px-4">
              Ready for a <span className="text-teal-500">Healthier Smile</span>?
            </h2>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto px-4">
              Take the first step towards optimal oral health. Our team is ready to provide 
              you with exceptional dental care in a comfortable environment.
            </p>
          </div>

          <motion.button
            onClick={() => window.open('https://wa.me/601163003028', '_blank')}
            className="bg-white text-teal-800 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-heading font-bold text-base sm:text-lg hover:bg-gray-100 hover:shadow-2xl hover:shadow-white/25 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white inline-flex items-center space-x-2 group mx-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Book Your Appointment Now</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>

          <div className="pt-4 sm:pt-8">
            <p className="text-white/70 text-sm sm:text-base px-4">
              Or call us directly at <span className="text-white font-semibold">03-8081 3031</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;