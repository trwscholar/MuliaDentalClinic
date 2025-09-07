import React from 'react';
import { motion } from 'framer-motion';

const InsuranceMarquee = () => {
  // Placeholder insurance partner names - replace with actual partner logos
  const insurancePartners = [
    "PMCare", "MiCare", "CompuMed"
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-ink mb-3 sm:mb-4 px-4">
            Insurance Partners
          </h2>
          <p className="text-sm sm:text-base text-ink/70 px-4">Claim panel accepted for eligible plans</p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap" style={{ animationDuration: '20s' }}>
              {/* First set */}
              {insurancePartners.map((partner, index) => (
                <div
                  key={`first-${index}`}
                  className="flex-shrink-0 bg-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl shadow-sm border border-gray-100 hover:border-teal-500 hover:shadow-md transition-all duration-300 group cursor-pointer mx-2 sm:mx-4"
                >
                  <div className="text-center">
                    <div className="w-16 h-8 sm:w-20 sm:h-10 lg:w-24 lg:h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-1 sm:mb-2 group-hover:bg-teal-50 transition-colors duration-300">
                      <span className="text-xs font-medium text-ink/60 group-hover:text-teal-700 transition-colors duration-300">LOGO</span>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-ink group-hover:text-teal-700 transition-colors duration-300">
                      {partner}
                    </span>
                  </div>
                </div>
              ))}
              {/* Second set for seamless loop */}
              {insurancePartners.map((partner, index) => (
                <div
                  key={`second-${index}`}
                  className="flex-shrink-0 bg-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl shadow-sm border border-gray-100 hover:border-teal-500 hover:shadow-md transition-all duration-300 group cursor-pointer mx-2 sm:mx-4"
                >
                  <div className="text-center">
                    <div className="w-16 h-8 sm:w-20 sm:h-10 lg:w-24 lg:h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-1 sm:mb-2 group-hover:bg-teal-50 transition-colors duration-300">
                      <span className="text-xs font-medium text-ink/60 group-hover:text-teal-700 transition-colors duration-300">LOGO</span>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-ink group-hover:text-teal-700 transition-colors duration-300">
                      {partner}
                    </span>
                  </div>
                </div>
              ))}
              {/* Third set for extra smoothness */}
              {insurancePartners.map((partner, index) => (
                <div
                  key={`third-${index}`}
                  className="flex-shrink-0 bg-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl shadow-sm border border-gray-100 hover:border-teal-500 hover:shadow-md transition-all duration-300 group cursor-pointer mx-2 sm:mx-4"
                >
                  <div className="text-center">
                    <div className="w-16 h-8 sm:w-20 sm:h-10 lg:w-24 lg:h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-1 sm:mb-2 group-hover:bg-teal-50 transition-colors duration-300">
                      <span className="text-xs font-medium text-ink/60 group-hover:text-teal-700 transition-colors duration-300">LOGO</span>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-ink group-hover:text-teal-700 transition-colors duration-300">
                      {partner}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-gray-25 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-gray-25 to-transparent z-10 pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceMarquee;