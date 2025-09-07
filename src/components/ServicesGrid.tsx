import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smile,
  Search,
  Sparkles,
  Zap,
  ShieldCheck,
  Star,
  Wrench,
  Activity,
  X,
  Calendar
} from 'lucide-react';

type ServiceItem = {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  description: string;
  details?: string;
  image?: string; // modal header image
};

const ServicesGrid = () => {
  const services: ServiceItem[] = [
    {
      icon: ShieldCheck,
      name: 'Preventive Dentistry',
      description: 'Routine check-ups, cleanings, and personalised oral health guidance',
      details:
        'Maintain long-term oral health with thorough exams, gentle scaling/polishing, and easy-to-follow care tips for the whole family.',
    },
    {
      icon: Zap,
      name: 'Orthodontics (Braces & Retainers)',
      description: 'Straighten teeth and improve bite alignment',
      details:
        'Options for comfortable, effective alignment. We\'ll recommend the right path after a friendly consultation.',
    },
    {
      icon: Wrench,
      name: 'Restorative Dentistry',
      description: 'Fix damaged teeth with fillings, crowns, or implants',
      details:
        'Protect and restore your teeth with durable, natural-looking solutions designed for comfort and long-term strength.',
    },
    {
      icon: Sparkles,
      name: 'Cosmetic Dentistry',
      description: 'Whitening, veneers, and smile-enhancing treatments',
      details:
        'Brighten or refine your smile with safe whitening and aesthetic options tailored to your goals.',
    },
    {
      icon: Star,
      name: 'Dental Crowns',
      description: 'Protect and rebuild weakened or broken teeth',
      details:
        'Custom crowns restore shape, strength, and function while blending with your natural smile.',
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  // Modal state
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const openModal = (service: ServiceItem) => {
    setSelected(service);
    setOpen(true);
  };

  return (
    <section id="services" className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-ink mb-4 sm:mb-6 px-4">
            Our Dental Services
          </h2>
          <p className="text-base sm:text-lg text-ink/70 max-w-2xl mx-auto px-4">
            Comprehensive dental care tailored to your needs, from routine check-ups to advanced treatments
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.button
              type="button"
              key={index}
              variants={itemVariants}
              onClick={() => openModal(service)}
              className="bg-gray-25 p-4 sm:p-6 rounded-xl hover:bg-white hover:shadow-xl hover:border-teal-500 hover:-translate-y-2 transition-all duration-300 border border-transparent group cursor-pointer text-left"
              whileHover={{
                y: -8,
                boxShadow: '0 10px 30px rgba(15, 164, 198, 0.15)'
              }}
            >
              <div className="text-center space-y-3 sm:space-y-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center mx-auto group-hover:bg-teal-700 transition-colors duration-300 shadow-sm">
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-teal-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-ink group-hover:text-teal-700 transition-colors duration-300 text-center">
                  {service.name}
                </h3>
                <p className="text-ink/70 text-xs sm:text-sm leading-relaxed text-center">{service.description}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />

            {/* Card */}
            <motion.div
              role="dialog"
              aria-modal="true"
              className="relative z-[61] w-full max-w-2xl rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden mx-2 sm:mx-4"
              initial={{ y: 24, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              {/* Image header */}
              <div className="h-40 sm:h-56 w-full overflow-hidden bg-gray-100">
                {/* If no image is provided, fall back to a subtle gradient with icon */}
                {selected.image ? (
                  <img
                    src={selected.image}
                    alt={selected.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-sky-50 to-gray-25 flex items-center justify-center">
                    <div className="p-3 sm:p-4 rounded-2xl bg-white shadow">
                      {selected.icon && <selected.icon className="w-8 h-8 sm:w-10 sm:h-10 text-teal-700" />}
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-semibold text-ink text-center sm:text-left flex-1">{selected.name}</h3>
                  <button
                    onClick={() => setOpen(false)}
                    className="p-2 rounded-lg text-ink/70 hover:bg-gray-25"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="mt-3 text-sm sm:text-base text-ink/80 leading-relaxed text-center sm:text-left">
                  {selected.details ?? selected.description}
                </p>

                {/* Centered CTA */}
                <div className="mt-4 sm:mt-6 flex justify-center">
                  <a
                    href="https://wa.me/601163003028"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-700 text-white px-4 sm:px-5 py-2 sm:py-2.5 font-medium hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm sm:text-base"
                  >
                    <Calendar className="w-4 h-4" />
                    Book {selected.name} Appointment
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ServicesGrid;
