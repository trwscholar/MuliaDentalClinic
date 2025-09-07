import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Mail, Phone, Clipboard } from 'lucide-react';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    service: '',
    date: '',
    time: ''
  });

  const services = [
    'General Check-up',
    'Teeth Cleaning',
    'Teeth Whitening',
    'Dental Filling',
    'Root Canal',
    'Orthodontics/Braces',
    'Cosmetic Dentistry',
    'Emergency Care'
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Appointment booked:', formData);
    // Redirect to WhatsApp
    window.open('https://wa.me/601163003028', '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="appointment" className="py-12 sm:py-20 bg-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-ink mb-4 sm:mb-6 px-4">
            Book an Appointment
          </h2>
          <p className="text-base sm:text-lg text-ink/70 max-w-2xl mx-auto px-4">
            Schedule your visit with ease. Choose your preferred time and service, 
            and we'll take care of the rest.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-lg space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-teal-500" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    required
                  />
                </div>
                
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-teal-500" />
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-teal-500" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                  required
                />
              </div>

              <div className="relative">
                <Clipboard className="absolute left-3 top-3 h-5 w-5 text-teal-500" />
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 appearance-none bg-white text-sm sm:text-base"
                  required
                >
                  <option value="">Select a Service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-teal-500" />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    required
                  />
                </div>
                
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-5 w-5 text-teal-500" />
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 appearance-none bg-white text-sm sm:text-base"
                    required
                  >
                    <option value="">Select Time</option>
                    {timeSlots.map((time, index) => (
                      <option key={index} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <motion.button
                type="submit"
                className="w-full bg-teal-700 text-white py-3 sm:py-4 rounded-xl font-heading font-semibold text-base sm:text-lg hover:bg-teal-600 hover:shadow-xl hover:shadow-teal-500/25 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book via WhatsApp
              </motion.button>
            </form>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-ink mb-3 sm:mb-4 text-center lg:text-left">
                Easy Online Booking
              </h3>
              <p className="text-sm sm:text-base text-ink/70 leading-relaxed text-center lg:text-left">
                Book your appointment in just a few clicks. Our convenient online system 
                lets you choose your preferred date, time, and service type.
              </p>
            </div>

            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg">
              <h4 className="font-heading font-semibold text-base sm:text-lg text-ink mb-3 sm:mb-4 text-center lg:text-left">Office Hours</h4>
              <div className="space-y-2 text-sm sm:text-base text-ink/70">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>10:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>By appointment</span>
                </div>
              </div>
            </div>

            <div className="bg-teal-700 p-4 sm:p-6 rounded-xl text-white">
              <h4 className="font-heading font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-center lg:text-left">Book Appointment</h4>
              <p className="text-sm sm:text-base text-white/90 mb-3 sm:mb-4 text-center lg:text-left">
                Ready to schedule your visit? Contact us via WhatsApp for quick booking 
                and any questions about our services.
              </p>
              <div className="flex justify-center lg:justify-start">
                <button 
                onClick={() => window.open('https://wa.me/601163003028', '_blank')}
                className="bg-white text-teal-700 px-4 sm:px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 text-sm sm:text-base"
                >
                WhatsApp Us
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;