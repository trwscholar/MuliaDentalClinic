import React from 'react';
import { motion } from 'framer-motion';
import { Award, DollarSign, Zap, Heart } from 'lucide-react';

const TrustBar = () => {
  const trustItems = [
    {
      icon: Award,
      title: "Certified Dentists",
      description: "Licensed professionals with years of experience"
    },
    {
      icon: DollarSign,
      title: "Affordable Care",
      description: "Quality dental care at competitive prices"
    },
    {
      icon: Zap,
      title: "Advanced Technology",
      description: "State-of-the-art equipment and techniques"
    },
    {
      icon: Heart,
      title: "Patient Comfort",
      description: "Gentle care in a relaxing environment"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      }
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-gray-25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-sm hover:shadow-md hover:border-teal-500 hover:-translate-y-1 transition-all duration-300 border border-gray-100 group"
              whileHover={{ y: -5 }}
            >
              <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-sky-50 rounded-full flex items-center justify-center group-hover:bg-teal-500 transition-colors duration-300">
                  <item.icon className="w-6 h-6 sm:w-8 sm:h-8 text-teal-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-ink text-center">{item.title}</h3>
                <p className="text-ink/70 text-xs sm:text-sm leading-relaxed text-center">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;