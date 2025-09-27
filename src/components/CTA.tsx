'use client'

import { ArrowRight, Sparkles, Mail, Phone } from 'lucide-react'

const CTA = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-neon-blue/10 via-neon-purple/10 to-neon-pink/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <div className="flex justify-center mb-6">
              <Sparkles className="w-16 h-16 text-neon-blue animate-pulse" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text glow-text">Ready to Build</span>
              <br />
              <span className="text-white">The Future Together?</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Don't let your competitors get ahead. Start your AI transformation today 
              and unlock unprecedented growth for your business.
            </p>
          </div>

          {/* Main CTA Card */}
          <div className="holographic rounded-3xl p-8 md:p-12 mb-12 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5 animate-pulse" />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Get Your Free AI Strategy Consultation
              </h3>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Book a 30-minute consultation with our AI experts. We'll analyze your business 
                needs and create a custom roadmap for your AI transformation.
              </p>

              {/* Benefits List */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  'Custom AI Strategy',
                  'ROI Analysis',
                  'Implementation Roadmap'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center justify-center space-x-2 text-neon-blue">
                    <ArrowRight className="w-4 h-4" />
                    <span className="font-semibold">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="group bg-gradient-to-r from-neon-blue to-neon-purple px-8 py-4 rounded-full text-white font-semibold text-lg hover:shadow-2xl hover:shadow-neon-blue/50 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                <button className="holographic px-8 py-4 rounded-full text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 border border-neon-blue/50">
                  View Case Studies
                </button>
              </div>
            </div>
          </div>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Contact */}
            <div className="holographic rounded-2xl p-6 group hover:scale-105 transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-neon-blue to-cyan-400 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <h4 className="text-lg font-semibold text-white mb-1">Email Us</h4>
                  <p className="text-neon-blue">hello@aiagency.com</p>
                </div>
              </div>
            </div>

            {/* Phone Contact */}
            <div className="holographic rounded-2xl p-6 group hover:scale-105 transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-neon-purple to-violet-400 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <h4 className="text-lg font-semibold text-white mb-1">Call Us</h4>
                  <p className="text-neon-purple">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-gray-800">
            <p className="text-gray-400 mb-4">Trusted by industry leaders worldwide</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
              {['Microsoft', 'Google', 'Amazon', 'Tesla', 'Apple'].map((company, index) => (
                <div key={index} className="text-gray-500 font-semibold text-lg">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA