import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiAward, FiBook, FiUsers } from 'react-icons/fi';

const certifications = [
  { name: 'Microsoft MVP', count: '5+' },
  { name: 'Azure Certified', count: '20+' },
  { name: 'Dynamics Specialists', count: '15+' },
  { name: 'Power Platform Experts', count: '10+' },
];

const values = [
  {
    icon: FiUsers,
    title: 'People-First',
    description: 'We believe in genuine partnerships and human connections beyond contracts.'
  },
  {
    icon: FiBook,
    title: 'Continuous Learning',
    description: 'Our team stays ahead with continuous education and Microsoft certifications.'
  },
  {
    icon: FiAward,
    title: 'Excellence Driven',
    description: 'We are committed to delivering exceptional value and innovative solutions.'
  }
];

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <section
      id="team"
      ref={ref}
      className="relative min-h-screen py-20 bg-gradient-to-br from-primary-100 via-white to-sky-100 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-20 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-20 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -50, 0],
          }}
          transition={{
            duration: 10,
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
            Meet <span className="text-gradient">TechBirch</span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            A passionate team of Microsoft experts dedicated to transforming businesses
            through innovation and technology excellence.
          </motion.p>
        </motion.div>

        {/* Company Story */}
        <motion.div
          className="bg-white/80 backdrop-blur-lg rounded-3xl p-12 mb-16 shadow-xl border border-primary-200/50"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded with a vision to empower businesses through Microsoft technologies,
                TechBirch has grown into a trusted partner for organizations seeking digital
                transformation.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our team combines deep technical expertise with a people-first approach,
                ensuring that every solution we deliver is tailored to your unique needs
                and drives measurable business outcomes.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From startups to Fortune 500 companies, we've helped organizations across
                industries unlock their full potential through strategic adoption of
                Microsoft solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white text-center shadow-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                >
                  <div className="text-4xl font-bold mb-2">{cert.count}</div>
                  <div className="text-sm opacity-90">{cert.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Our Values */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 + index * 0.2, duration: 0.8 }}
              >
                <motion.div
                  className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-primary-200/50 text-center h-full hover:shadow-xl transition-shadow"
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="text-white text-3xl" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;
