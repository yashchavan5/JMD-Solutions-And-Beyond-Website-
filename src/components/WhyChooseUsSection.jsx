import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Why Choose Us Section
const WhyChooseUsSection = () => {
  const benefits = [
    {
      icon: '📊',
      title: 'Real-Time Intelligence',
      description: 'Access accurate, real-time data to drive smarter decisions'
    },
    {
      icon: '📈',
      title: 'Measurable Impact',
      description: 'Track performance, uncover insights, and achieve data-backed growth'
    },
    {
      icon: '🔗',
      title: 'Seamless Integration',
      description: 'Connect tools, teams, and workflows with intelligent automation'
    },
    {
      icon: '⚡',
      title: 'Fast Setup',
      description: 'Ready AI workflows that get you up and running quickly'
    },
    {
      icon: '🎯',
      title: 'Expert Support',
      description: 'AI guidance and dedicated support throughout your journey'
    },
    {
      icon: '📱',
      title: 'Built to Scale',
      description: 'Solutions that grow and adapt with your business needs'
    }
  ];

  return (
    <section id="why-us" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Us?
            </span>
          </h2>
          <p className="text-xl text-purple-300 max-w-3xl mx-auto">
            Everything you need to automate, optimize, and scale
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative bg-purple-950/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-purple-300 text-sm">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Why Choose Us Over{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Others
            </span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8">
              <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl">✨</span> JMD Solutions
              </h4>
              <ul className="space-y-4">
                {[
                  'Fast setup with ready AI workflows',
                  'Built to grow and adapt with you',
                  'Real-time, AI-powered analytics',
                  'Automates tasks, reducing overhead',
                  'Expert support + AI guidance'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-purple-950/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8">
              <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl opacity-50">⚠️</span> Others
              </h4>
              <ul className="space-y-4">
                {[
                  'Slower execution and manual setup',
                  'Requires manual updates as you scale',
                  'Limited or delayed reporting',
                  'Higher labor costs, less automation',
                  'Generic support or none at all'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-purple-400">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


export default WhyChooseUsSection;
