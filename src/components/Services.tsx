'use client'

import { Bot, Brain, Eye, MessageSquare, BarChart3, Shield, Zap, Cpu } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Bot,
      title: 'AI Chatbots & Virtual Assistants',
      description: 'Intelligent conversational AI that understands context and provides human-like interactions.',
      features: ['24/7 Customer Support', 'Multi-language Support', 'Context Awareness', 'Custom Training'],
      color: 'from-neon-blue to-cyan-400'
    },
    {
      icon: Brain,
      title: 'Machine Learning Solutions',
      description: 'Custom ML models that learn from your data to predict trends and automate decisions.',
      features: ['Predictive Analytics', 'Pattern Recognition', 'Automated Decision Making', 'Real-time Learning'],
      color: 'from-neon-purple to-violet-400'
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      description: 'Advanced image and video analysis for object detection, facial recognition, and quality control.',
      features: ['Object Detection', 'Facial Recognition', 'Quality Inspection', 'Real-time Processing'],
      color: 'from-neon-pink to-rose-400'
    },
    {
      icon: MessageSquare,
      title: 'Natural Language Processing',
      description: 'Understand and process human language for sentiment analysis, translation, and content generation.',
      features: ['Sentiment Analysis', 'Language Translation', 'Content Generation', 'Text Summarization'],
      color: 'from-neon-green to-emerald-400'
    },
    {
      icon: BarChart3,
      title: 'AI-Powered Analytics',
      description: 'Transform your data into actionable insights with advanced AI analytics and visualization.',
      features: ['Data Mining', 'Trend Analysis', 'Predictive Modeling', 'Interactive Dashboard'],
      color: 'from-cyan-400 to-teal-400'
    },
    {
      icon: Shield,
      title: 'AI Security & Ethics',
      description: 'Secure and ethical AI implementation with privacy protection and bias mitigation.',
      features: ['Privacy Protection', 'Bias Mitigation', 'Compliance Monitoring', 'Ethical AI Guidelines'],
      color: 'from-orange-400 to-red-400'
    }
  ]

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <Cpu className="w-12 h-12 text-neon-blue animate-spin-slow" />
              <div className="absolute inset-0 bg-neon-blue/20 rounded-full blur-md animate-pulse" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Our AI Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive AI solutions designed to revolutionize your business operations and drive unprecedented growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group holographic rounded-2xl p-8 hover:scale-105 transition-all duration-500 cursor-pointer"
            >
              {/* Icon */}
              <div className="relative mb-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-neon-blue transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-400">
                    <Zap className="w-4 h-4 text-neon-blue mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5 rounded-2xl" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-neon-blue to-neon-purple px-8 py-4 rounded-full text-white font-semibold text-lg hover:shadow-2xl hover:shadow-neon-blue/50 transition-all duration-300 transform hover:scale-105">
            Explore All Services
          </button>
        </div>
      </div>
    </section>
  )
}

export default Services