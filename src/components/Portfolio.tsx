import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: 'Enterprise CRM Transformation',
    client: 'Fortune 500 Manufacturing Company',
    description: 'Implemented comprehensive Dynamics 365 Sales and Customer Service solution, resulting in 40% improvement in customer satisfaction.',
    technologies: ['Dynamics 365', 'Power Platform', 'Azure'],
    results: '40% increase in customer satisfaction',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'Cloud Infrastructure Modernization',
    client: 'Global Financial Services Firm',
    description: 'Migrated legacy infrastructure to Azure cloud, achieving 50% cost reduction and enhanced scalability.',
    technologies: ['Azure', 'DevOps', 'Security'],
    results: '50% cost reduction achieved',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'Power Platform Automation Suite',
    client: 'Healthcare Organization',
    description: 'Developed custom Power Apps and automated 15+ critical workflows, saving 200+ hours monthly.',
    technologies: ['Power Apps', 'Power Automate', 'Power BI'],
    results: '200+ hours saved monthly',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    id: 4,
    title: 'M365 Security Implementation',
    client: 'Technology Startup',
    description: 'Deployed comprehensive Microsoft 365 security suite with zero-trust architecture and compliance framework.',
    technologies: ['Microsoft 365', 'Defender', 'Entra ID'],
    results: '99.9% threat prevention rate',
    gradient: 'from-green-500 to-emerald-500'
  }
];

const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <section
      id="portfolio"
      ref={ref}
      className="relative min-h-screen py-20 bg-gradient-to-br from-white via-primary-50 to-blue-50 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary-300 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-sky-300 rounded-full blur-3xl" />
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
            Our <span className="text-gradient">Success Stories</span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            Transforming businesses across industries with innovative Microsoft solutions
            and measurable results.
          </motion.p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.2, duration: 0.8 }}
            >
              <motion.div
                className="bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-xl border border-primary-200/50 h-full hover:shadow-2xl transition-shadow group"
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Project Image/Gradient Header */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <motion.div
                    className="absolute inset-0 bg-black/20"
                    whileHover={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="text-white text-6xl font-bold opacity-20"
                      whileHover={{ scale: 1.1, opacity: 0.3 }}
                    >
                      {`0${project.id}`}
                    </motion.div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <p className="text-sm text-primary-600 font-semibold mb-2 uppercase tracking-wide">
                    {project.client}
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Results */}
                  <div className="pt-6 border-t border-primary-200 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Key Result</p>
                      <p className="font-bold text-primary-600">
                        {project.results}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white hover:bg-primary-600 transition-colors"
                    >
                      <FiExternalLink className="text-xl" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.4 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-primary-500 text-primary-600 rounded-full font-semibold hover:bg-primary-500 hover:text-white transition-all"
          >
            View All Case Studies
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
