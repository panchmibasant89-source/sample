import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiAward, FiTrendingUp, FiUsers } from 'react-icons/fi';

const reasons = [
  {
    icon: FiAward,
    title: 'Seasoned Microsoft Experts',
    description: 'Over 30+ years of combined experience delivering cutting-edge Microsoft solutions. Our team includes certified professionals, MVPs, and trainers.',
    stats: '30+ Years Experience'
  },
  {
    icon: FiTrendingUp,
    title: 'Outcome-Driven Solutions',
    description: 'We don\'t just join teams, we deliver results. Our focus is on accelerating progress, scaling impact, and building lasting capabilities for your business.',
    stats: '98% Success Rate'
  },
  {
    icon: FiUsers,
    title: 'People-First Approach',
    description: 'We believe in genuine partnerships. Our human-centric approach ensures that we understand your unique challenges and deliver tailored solutions.',
    stats: '500+ Happy Clients'
  }
];

const WhyUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-br from-white via-primary-50 to-primary-100 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Why Choose{' '}
            <span className="text-gradient">TechBirch</span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            Your experienced, go-to Microsoft Cloud partner committed to delivering
            exceptional value and innovative solutions.
          </motion.p>
        </motion.div>

        {/* Reason Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.2, duration: 0.8 }}
              >
                <motion.div
                  className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-primary-200/50 h-full hover:shadow-2xl transition-shadow"
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Icon */}
                  <motion.div
                    className="bg-gradient-to-br from-primary-500 to-primary-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="text-white text-3xl" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {reason.description}
                  </p>

                  {/* Stats */}
                  <div className="pt-6 border-t border-primary-200">
                    <p className="text-primary-600 font-bold text-lg">
                      {reason.stats}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Microsoft Partner Badge */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.4 }}
        >
          <div className="inline-flex items-center gap-4 bg-white/90 backdrop-blur-lg rounded-full px-8 py-4 shadow-lg border border-primary-200">
            <div className="flex items-center gap-2">
              <svg className="w-8 h-8 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.5 3v8.5H3V3h8.5zm0 18v-8.5H3V21h8.5zm9.5 0v-8.5h-8.5V21H21zm0-18v8.5h-8.5V3H21z"/>
              </svg>
              <span className="font-bold text-gray-900">Microsoft Solutions Partner</span>
            </div>
            <span className="text-gray-400">|</span>
            <span className="text-primary-600 font-semibold">Certified & Trusted</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUs;
