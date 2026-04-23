import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Clients Section
const ClientsSection = () => {
  const clients = [
    {
      name: "Max's SaaS Revolution",
      company: 'CloudFlow',
      description: 'Implemented AI automation in their processes. This move slashed operational costs by 50% and boosted team productivity by 75%.',
      metrics: [
        { value: '60%', label: 'Increase in ROI' },
        { value: '45%', label: 'Boost in revenue' }
      ],
      gradient: 'from-purple-600 to-blue-600'
    },
    {
      name: "Emily's E-commerce Success",
      company: 'BloomTech',
      description: 'Transformed their marketing efforts using AI-powered tools. This shift resulted in a 60% increase in ROI and a 45% improvement in customer personalization.',
      metrics: [
        { value: '70%', label: 'Growth in sales' },
        { value: '50%', label: 'Rise in engagement' }
      ],
      gradient: 'from-pink-600 to-purple-600'
    },
    {
      name: "Sophia's Retail Breakthrough",
      company: 'Trendify',
      description: 'Used AI-driven analytics to dive deep into customer behavior. The insights led to a 40% increase in engagement and a 30% rise in repeat purchases.',
      metrics: [
        { value: '40%', label: 'Gain in retention' },
        { value: '50%', label: 'Surge in profits' }
      ],
      gradient: 'from-cyan-600 to-teal-600'
    }
  ];

  const testimonial = {
    text: "They took the time to understand our challenges, identified our target audience, and made our brand shine. Their solutions were very effective!",
    author: "Sarah Johnson",
    role: "CEO, TechStart Inc."
  };

  return (
    <section id="clients" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Success Stories to{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Inspire
            </span>
          </h2>
          <p className="text-xl text-purple-300">
            Discover how businesses achieve results with our solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {clients.map((client, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative bg-purple-950/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 h-full hover:border-purple-400/50 transition-all">
                <h3 className="text-2xl font-bold text-white mb-2">{client.name}</h3>
                <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${client.gradient} text-white text-sm font-semibold mb-4`}>
                  {client.company}
                </div>
                <p className="text-purple-300 mb-6 leading-relaxed">{client.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  {client.metrics.map((metric, j) => (
                    <div key={j} className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {metric.value}
                      </div>
                      <div className="text-sm text-purple-300 mt-1">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-2xl blur-2xl"></div>
            <div className="relative bg-purple-950/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-12 text-center">
              <svg className="w-16 h-16 mx-auto mb-6 text-purple-400 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-2xl text-white leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xl">
                  {testimonial.author[0]}
                </div>
                <div className="text-left">
                  <div className="text-white font-bold">{testimonial.author}</div>
                  <div className="text-purple-300 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


export default ClientsSection;
