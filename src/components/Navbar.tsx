import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaGithub, FaEnvelope } from 'react-icons/fa';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const sections = [
    { name: 'Home', id: 'hero' },
    { name: 'Services', id: 'services' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'Tech Stack', id: 'tech-stack' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Team', id: 'team' },
    { name: 'Insights', id: 'insights' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sectionElements = sections.map(section =>
        document.getElementById(section.id)
      );

      const currentSection = sectionElements.findIndex((element) => {
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (currentSection !== -1) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-lg shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold"
          >
            <span className="text-gradient">TechBirch</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-700 hover:text-primary-600 transition-colors">
              What We Do
            </a>
            <a href="#why-us" className="text-gray-700 hover:text-primary-600 transition-colors">
              Why Us
            </a>
            <a href="#portfolio" className="text-gray-700 hover:text-primary-600 transition-colors">
              Portfolio
            </a>
            <a href="#insights" className="text-gray-700 hover:text-primary-600 transition-colors">
              Insights
            </a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors"
            >
              Get In Touch
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Vertical Section Navigation - Right Side */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
        <div className="flex flex-col space-y-4">
          {sections.map((section, index) => (
            <motion.button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="group relative"
              whileHover={{ scale: 1.2 }}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeSection === index
                    ? 'bg-primary-500 scale-125'
                    : 'bg-gray-300 hover:bg-primary-300'
                }`}
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {section.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Social Media Sidebar - Left Side */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
        <div className="flex flex-col space-y-6">
          {[
            { icon: FaLinkedin, href: '#', color: 'hover:text-blue-600' },
            { icon: FaTwitter, href: '#', color: 'hover:text-sky-500' },
            { icon: FaGithub, href: '#', color: 'hover:text-gray-900' },
            { icon: FaEnvelope, href: '#contact', color: 'hover:text-primary-500' },
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              whileHover={{ scale: 1.2, x: 2 }}
              className={`text-gray-400 ${social.color} transition-colors text-xl`}
            >
              <social.icon />
            </motion.a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
