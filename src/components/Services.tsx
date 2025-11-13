import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FiLayers,
  FiZap,
  FiCloud,
  FiShield
} from 'react-icons/fi';
import AnimatedBackground from './AnimatedBackground';

interface Service {
  id: number;
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  bgColor: string;
}

const services: Service[] = [
  {
    id: 1,
    icon: FiLayers,
    title: 'Dynamics 365 Implementation',
    description: 'Empower your business with unified operations and enhanced customer engagement through comprehensive Dynamics 365 solutions.',
    features: [
      'Unified business operations',
      'Enhanced customer engagement',
      'Data-driven insights',
      'Seamless integration'
    ],
    bgColor: 'from-primary-100 to-white'
  },
  {
    id: 2,
    icon: FiZap,
    title: 'Power Platform Solutions',
    description: 'Unlock infinite possibilities by transforming ideas into impactful solutions with low-code automation and analytics.',
    features: [
      'Custom app development',
      'Workflow automation',
      'Advanced analytics',
      'Rapid deployment'
    ],
    bgColor: 'from-sky-100 to-primary-50'
  },
  {
    id: 3,
    icon: FiCloud,
    title: 'Azure Cloud Services',
    description: 'Modernize your infrastructure with scalable, secure, and cost-effective Azure cloud solutions tailored to your needs.',
    features: [
      'Cloud migration',
      'Infrastructure optimization',
      'Scalable architecture',
      'Cost optimization'
    ],
    bgColor: 'from-blue-100 to-sky-50'
  },
  {
    id: 4,
    icon: FiShield,
    title: 'Modern Work & Security',
    description: 'Protect your organization with comprehensive security solutions while enabling seamless collaboration and productivity.',
    features: [
      'Microsoft 365 deployment',
      'Advanced threat protection',
      'Identity management',
      'Compliance solutions'
    ],
    bgColor: 'from-indigo-100 to-blue-50'
  }
];

const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const Icon = service.icon;

  return (
    <motion.section
      ref={ref}
      id={`service-${service.id}`}
      className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br ${service.bgColor}`}
    >
      <AnimatedBackground color="primary" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Icon and Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              className="relative w-full h-96 flex items-center justify-center"
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-primary-600/20 rounded-3xl blur-3xl" />
              <Icon className="relative text-primary-500 w-48 h-48 drop-shadow-2xl" />
            </motion.div>
          </motion.div>

          {/* Right side - Service Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-primary-200/50"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="bg-primary-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Icon className="text-white text-3xl" />
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="flex items-center text-gray-700"
                  >
                    <svg
                      className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-primary-500 text-primary-600 rounded-full font-semibold hover:bg-primary-500 hover:text-white transition-all"
              >
                LEARN MORE
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

const Services = () => {
  return (
    <div id="services">
      {services.map((service, index) => (
        <ServiceCard key={service.id} service={service} index={index} />
      ))}
    </div>
  );
};

export default Services;
