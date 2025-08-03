import React from 'react';

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import '../css/Footer.css'; // Assuming you have a CSS file for styling

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-black text-white pt-16 pb-8 px-4 md:px-8 w-full"
    >
      <div className="max-w-7xl mx-auto">
        {/* 3D Effect Container */}
        <div className="relative">
          {/* Main Footer Content */}
          <div className="relative z-10 bg-white text-black rounded-t-3xl p-8 md:p-12 transform -translate-y-1 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Navigation Section */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Navigation</h3>
                <ul className="space-y-3">
                  {[
                    { name: "Home", link: "#home" },
                    { name: "About", link: "#about" },
                    { name: "Skills", link: "#skills" },
                    { name: "Contact", link: "#contact" },
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <a 
                        href={item.link} 
                        className="hover:text-gray-600 transition-colors duration-300"
                      >
                        {item.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Contact Section */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
                <p className="text-gray-700 ">
                  Have a project in mind? Let's collaborate and create something amazing together.
                </p>
                <motion.a
                  href="mailto:contact@example.com"
                  whileHover={{ scale: 1.05 }}
                  className="inline-block mt-4 px-6 py-3 bg-black text-white rounded-full font-medium"
                >
                  Contact Me
                </motion.a>
              </div>

              {/* Social Section */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Connect</h3>
                <div className="flex space-x-4">
                  <motion.a
                    href="https://www.linkedin.com/in/muneeb-hanif-dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5 }}
                    className="p-3 bg-black text-white rounded-full"
                  >
                    <FiLinkedin size={20} />
                  </motion.a>
                  <motion.a
                    href="https://github.com/muneebhanif"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5 }}
                    className="p-3 bg-black text-white rounded-full"
                  >
                    <FiGithub size={20} />
                  </motion.a>
                  <motion.a
                    href="mailto:muneebhanif519@gmail.com"
                    whileHover={{ y: -5 }}
                    className="p-3 bg-black text-white rounded-full"
                  >
                    <FiMail size={20} />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Effect Bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gray-800 rounded-b-3xl transform translate-y-1"></div>
        </div>

        {/* Copyright */}
        <div className="mt-12 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Muneeb Hanif. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;