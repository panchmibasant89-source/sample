import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const technologies = [
  { name: 'Microsoft Azure', color: 'from-blue-500 to-blue-600' },
  { name: 'Dynamics 365', color: 'from-purple-500 to-purple-600' },
  { name: 'Power Platform', color: 'from-pink-500 to-pink-600' },
  { name: 'Microsoft 365', color: 'from-orange-500 to-orange-600' },
  { name: 'Power BI', color: 'from-yellow-500 to-yellow-600' },
  { name: 'SharePoint', color: 'from-teal-500 to-teal-600' },
  { name: 'Teams', color: 'from-indigo-500 to-indigo-600' },
  { name: 'Power Apps', color: 'from-violet-500 to-violet-600' },
  { name: 'Power Automate', color: 'from-sky-500 to-sky-600' },
  { name: 'Azure DevOps', color: 'from-cyan-500 to-cyan-600' },
  { name: 'Entra ID', color: 'from-emerald-500 to-emerald-600' },
  { name: 'Defender', color: 'from-red-500 to-red-600' },
];

const TechStack = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <section
      id="tech-stack"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-br from-primary-100 via-white to-sky-100 overflow-hidden"
    >
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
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
            Our <span className="text-gradient">Technology Stack</span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            Leveraging the complete suite of Microsoft technologies to deliver
            comprehensive solutions for your business.
          </motion.p>
        </motion.div>

        {/* Microsoft Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                delay: 0.6 + index * 0.1,
                duration: 0.5,
              }}
            >
              <motion.div
                className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-primary-200/50 hover:shadow-2xl transition-shadow group"
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Icon Placeholder with Gradient */}
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-xl mb-4 flex items-center justify-center mx-auto shadow-lg`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.5 3v8.5H3V3h8.5zm0 18v-8.5H3V21h8.5zm9.5 0v-8.5h-8.5V21H21zm0-18v8.5h-8.5V3H21z" />
                  </svg>
                </motion.div>

                <h3 className="text-center font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {tech.name}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.8 }}
        >
          <p className="text-gray-600 mb-6 text-lg">
            Ready to transform your business with Microsoft technologies?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            Let's Talk
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
