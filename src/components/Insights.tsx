import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCalendar, FiClock, FiArrowRight } from 'react-icons/fi';

const articles = [
  {
    id: 1,
    title: 'Maximizing ROI with Dynamics 365: A Complete Guide',
    excerpt: 'Learn how to leverage Dynamics 365 to drive business growth and achieve measurable returns on your technology investment.',
    category: 'Dynamics 365',
    date: 'Nov 10, 2025',
    readTime: '5 min read',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'Azure Cloud Migration: Best Practices for 2025',
    excerpt: 'Discover the latest strategies and best practices for migrating your infrastructure to Microsoft Azure cloud platform.',
    category: 'Azure',
    date: 'Nov 8, 2025',
    readTime: '7 min read',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'Power Platform: Building Low-Code Solutions That Scale',
    excerpt: 'Explore how Power Platform enables rapid development of enterprise-grade applications with minimal code.',
    category: 'Power Platform',
    date: 'Nov 5, 2025',
    readTime: '6 min read',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    id: 4,
    title: 'Microsoft 365 Security: Protecting Your Digital Workspace',
    excerpt: 'Comprehensive insights into securing your Microsoft 365 environment with zero-trust architecture and advanced threat protection.',
    category: 'Security',
    date: 'Nov 1, 2025',
    readTime: '8 min read',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: 5,
    title: 'AI Copilot Integration: Transforming Business Productivity',
    excerpt: 'How Microsoft Copilot is revolutionizing workplace productivity and what it means for your organization.',
    category: 'AI & Innovation',
    date: 'Oct 28, 2025',
    readTime: '5 min read',
    gradient: 'from-indigo-500 to-violet-500'
  },
  {
    id: 6,
    title: 'Power BI Analytics: Turning Data into Actionable Insights',
    excerpt: 'Master the art of data visualization and business intelligence with Power BI to make informed decisions.',
    category: 'Power BI',
    date: 'Oct 25, 2025',
    readTime: '6 min read',
    gradient: 'from-yellow-500 to-orange-500'
  }
];

const Insights = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <section
      id="insights"
      ref={ref}
      className="relative min-h-screen py-20 bg-gradient-to-br from-white via-primary-50 to-primary-100 overflow-hidden"
    >
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-primary-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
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
            Latest <span className="text-gradient">Insights</span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            Stay updated with the latest trends, best practices, and expert insights
            on Microsoft technologies and digital transformation.
          </motion.p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
            >
              <motion.article
                className="bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg border border-primary-200/50 h-full hover:shadow-2xl transition-shadow group cursor-pointer"
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Gradient Header */}
                <div className={`h-32 bg-gradient-to-br ${article.gradient} relative overflow-hidden`}>
                  <motion.div
                    className="absolute inset-0 bg-black/10"
                    whileHover={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-800">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Article Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <FiCalendar className="text-primary-500" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FiClock className="text-primary-500" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <motion.div
                    className="flex items-center text-primary-600 font-semibold group-hover:gap-2 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    <span>Read More</span>
                    <FiArrowRight className="text-lg" />
                  </motion.div>
                </div>
              </motion.article>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.4 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-primary-500 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-primary-600 transition-colors"
          >
            View All Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Insights;
