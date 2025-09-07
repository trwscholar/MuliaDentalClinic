import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppFloat = () => {
  const whatsappNumber = "601163003028";
  const message = "Hi%20Mulia%20Dental%2C%20I%27d%20like%20to%20book%20an%20appointment.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <>
      <motion.div
        className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-12 h-12 sm:w-14 sm:h-14 bg-teal-700 rounded-full shadow-lg hover:shadow-2xl hover:shadow-teal-500/25 transition-all duration-300 flex items-center justify-center group"
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 0 30px rgba(15, 164, 198, 0.4)"
          }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            y: [0, -5, 0],
          }}
          transition={{
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:scale-110 transition-transform duration-300" />
          
          {/* Pulse Animation */}
          <div className="absolute inset-0 rounded-full bg-teal-700 animate-ping opacity-20"></div>
        </motion.a>
        
        {/* Tooltip - Hidden on mobile */}
        <motion.div
          className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-ink text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:block"
          initial={{ x: 10, opacity: 0 }}
          whileHover={{ x: 0, opacity: 1 }}
        >
          Chat with us on WhatsApp
          <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-ink"></div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default WhatsAppFloat;