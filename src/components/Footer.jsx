import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Footer
const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-purple-500/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-10 h-10" viewBox="0 0 50 50">
                <path
                  d="M25 5 L45 15 L45 35 L25 45 L5 35 L5 15 Z"
                  fill="none"
                  stroke="url(#footerGradient)"
                  strokeWidth="2"
                />
                <text x="25" y="30" fontSize="14" fill="#fff" textAnchor="middle" fontWeight="bold">
                  JMD
                </text>
                <defs>
                  <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              <div>
                <h3 className="text-lg font-bold text-white">JMD Solutions</h3>
                <p className="text-xs text-purple-300">& Beyond</p>
              </div>
            </div>
            <p className="text-purple-300 text-sm">
              Building the future of business automation with AI-powered solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'Why Us', 'Clients', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-purple-300 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {['AI Solutions', 'Automation', 'Integration', 'Analytics', 'Support'].map((service) => (
                <li key={service} className="text-purple-300">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-purple-300">
              <li>📧 landio@support.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 Innovation City, IC</li>
            </ul>
            <div className="flex gap-3 mt-4">
              {['LinkedIn', 'Twitter', 'GitHub'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-8 h-8 rounded-full bg-purple-600/30 flex items-center justify-center text-purple-300 hover:bg-purple-600/50 hover:text-white transition-all"
                >
                  {social[0]}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/30 pt-8 text-center">
          <p className="text-purple-400 text-sm">
            © 2024 JMD Solutions & Beyond. All rights reserved. Built with ❤️ and AI
          </p>
        </div>
      </div>
    </footer>
  );
};


export default Footer;
