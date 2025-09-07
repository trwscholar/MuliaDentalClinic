import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "Outstanding service! Dr. Smith and the team made my dental visit comfortable and stress-free. Highly recommended!",
      service: "General Check-up"
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "Professional teeth whitening service exceeded my expectations. My smile looks amazing now!",
      service: "Teeth Whitening"
    },
    {
      name: "Emma Davis",
      rating: 5,
      text: "The best dental clinic in town. Modern equipment, friendly staff, and excellent results.",
      service: "Cosmetic Dentistry"
    }
  ];

  return (
    <section id="testimonials" className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-ink mb-4 sm:mb-6 text-center lg:text-left">
                What Patients Say
              </h2>
              <p className="text-base sm:text-lg text-ink/70 leading-relaxed text-center lg:text-left">
                Real reviews from Google.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-heading font-bold text-ink">5.0/5</div>
                <div className="text-sm sm:text-base text-ink/70">Based on ~74 Google reviews</div>
              </div>
            </div>

            <motion.div
              className="bg-gray-25 p-4 sm:p-6 rounded-xl"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-sm sm:text-base text-ink/70 mb-3 sm:mb-4 text-center lg:text-left">
                <strong>Google Reviews:</strong> See what patients say about Klinik Pergigian Mulia Dental on Google Reviews.
              </p>
              <div className="flex justify-center lg:justify-start">
                <button className="bg-teal-700 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-teal-600 transition-colors duration-300 text-sm sm:text-base">
                  View All Reviews
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Testimonials */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-100 hover:border-teal-500 hover:shadow-xl transition-all duration-300 group"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-teal-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <div className="flex-1">
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-ink/80 mb-3 sm:mb-4 leading-relaxed">{testimonial.text}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-heading font-semibold text-sm sm:text-base text-ink">{testimonial.name}</div>
                        <div className="text-xs sm:text-sm text-teal-700">{testimonial.service}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;