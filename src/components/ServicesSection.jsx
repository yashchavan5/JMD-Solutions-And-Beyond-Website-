import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: '🤖',
      title: 'Custom AI Solutions',
      description: 'Build tailored AI systems that align with your business goals and challenges.',
      gradient: 'from-purple-600 to-blue-600'
    },
    {
      icon: '⚡',
      title: 'Workflow Automation',
      description: 'Automate complex business processes to boost speed, clarity, and efficiency.',
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      icon: '💬',
      title: 'AI Assistant',
      description: 'Deploy intelligent virtual agents to streamline tasks and customer interactions.',
      gradient: 'from-cyan-600 to-teal-600'
    },
    {
      icon: '📊',
      title: 'Real-Time Intelligence',
      description: 'Make smarter decisions with live data insights and AI-powered analytics.',
      gradient: 'from-teal-600 to-green-600'
    },
    {
      icon: '🎯',
      title: 'Sales & Marketing',
      description: 'Leverage AI to optimize campaigns, track leads, and personalize outreach.',
      gradient: 'from-pink-600 to-purple-600'
    },
    {
      icon: '🔗',
      title: 'Seamless Integrations',
      description: 'Connect your tools and apps for smooth, unified AI-powered workflows.',
      gradient: 'from-purple-600 to-indigo-600'
    }
  ];

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Smarter Services,{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Built with AI
            </span>
          </h2>
          <p className="text-xl text-purple-300 max-w-3xl mx-auto">
            Everything you need to automate operations, boost productivity, and scale your business
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative bg-purple-950/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 h-full hover:border-purple-400/50 transition-all">
                <div className={`text-5xl mb-4 w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-purple-300 leading-relaxed mb-6">{service.description}</p>
                <motion.a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-purple-400 font-semibold hover:gap-3 transition-all"
                  whileHover={{ x: 5 }}
                >
                  Learn More
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Code Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-2xl"></div>
          <div className="relative bg-gray-900/80 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-purple-300 text-sm font-mono">AutomationAgent.py</span>
            </div>
            <pre className="text-purple-300 font-mono text-sm overflow-x-auto">
              <code>{`class AutomationAgent:
    def __init__(self, activation_limit):
        self.activation_limit = activation_limit
        self.current_mode = "idle"
    
    def evaluate_task(self, workload_value):
        if workload_value > self.activation_limit:
            self.current_mode = "engaged"
            return "Automation agent activated!"
        return "Agent stays idle."
    
    def get_current_mode(self):
        return f"Mode: {self.current_mode}"`}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


export default ServicesSection;
