import React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Award, Heart, Clock, Users } from 'lucide-react';
import { HandWrittenTitle } from './ui/hand-writing-text';

const WhyChooseUs = () => {
  // Image slideshow for the right side
  const images = [
    'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/305566/pexels-photo-305566.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3779709/pexels-photo-3779709.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, []);

  const benefits = [
    { icon: Award, text: 'Experienced & Certified Dental Professionals' },
    { icon: Sparkles, text: 'Affordable Prices with 0% Instalment Plans' },
    { icon: Clock, text: 'Flexible Scheduling' },
    { icon: ShieldCheck, text: 'Quality Assurance & Modern Equipment' },
    { icon: Heart, text: 'Patient-Centered Care' },
    { icon: Users, text: 'Trusted by Happy Patients in Subang Jaya' },
  ];

  return (
    <section id="about" className="py-12 sm:py-20 bg-gradient-to-b from-teal-800 to-teal-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content (card for contrast) */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="rounded-3xl bg-white shadow-xl ring-1 ring-black/5 p-4 sm:p-6 lg:p-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-ink mb-4 text-center lg:text-left">
                Why Choose
              </h2>
              
              <div className="mb-4 sm:mb-6 -mx-2">
                <HandWrittenTitle title="Mulia Dental" />
              </div>

              <p className="mt-4 text-sm sm:text-base text-ink/80 leading-relaxed text-center lg:text-left">
                At Mulia Dental, your smile is our top priority. Our experienced and certified team delivers safe, precise care using modern technology—so every visit feels comfortable, clear, and effective.
              </p>

              <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={benefit.text}
                      initial={{ x: -30, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.06 }}
                      className="flex items-center gap-3 sm:gap-4 py-2 sm:py-3 border-b last:border-b-0 border-gray-200"
                    >
                      <span className="shrink-0 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-sky-50 ring-1 ring-teal-100">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-teal-700" />
                      </span>
                      <p className="text-sm sm:text-base text-ink font-medium">{benefit.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-first lg:order-last"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5">
              <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden">
                {images.map((image, index) => (
                  <motion.img
                    key={index}
                    src={image}
                    alt={`Dental office ${index + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ 
                      opacity: index === currentImageIndex ? 1 : 0,
                      scale: index === currentImageIndex ? 1 : 1.1
                    }}
                    transition={{ 
                      opacity: { duration: 0.8 },
                      scale: { duration: 8, ease: 'easeOut' }
                    }}
                  />
                ))}
              </div>
              {/* Slightly darker overlay for legibility if text is placed later */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent" />
            </div>

            {/* Floating Stats */}
            <motion.div
              className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white p-3 sm:p-6 rounded-xl shadow-lg ring-1 ring-black/5"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-center">
                <div className="text-xl sm:text-3xl font-heading font-bold text-teal-700">Happy</div>
                <div className="text-xs sm:text-sm text-ink/70">Patients</div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-white p-3 sm:p-6 rounded-xl shadow-lg ring-1 ring-black/5"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-center">
                <div className="text-xl sm:text-3xl font-heading font-bold text-teal-700">Years</div>
                <div className="text-xs sm:text-sm text-ink/70">Experience</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
