'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Sparkles, Cpu, Network } from 'lucide-react'

const Hero = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const floatingIcons = [
    { Icon: Sparkles, delay: '0s', position: 'top-20 left-10' },
    { Icon: Cpu, delay: '1s', position: 'top-40 right-20' },
    { Icon: Network, delay: '2s', position: 'bottom-40 left-20' },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, delay, position }, index) => (
        <div
          key={index}
          className={`absolute ${position} animate-float hidden lg:block`}
          style={{ animationDelay: delay }}
        >
          <Icon className="w-8 h-8 text-neon-blue/30" />
        </div>
      ))}

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="block gradient-text glow-text">The Future of</span>
            <span className="block text-white mt-2">
              Artificial Intelligence
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transforming businesses with cutting-edge AI solutions. 
            <span className="text-neon-blue"> Automate</span>, 
            <span className="text-neon-purple"> Innovate</span>, and 
            <span className="text-neon-pink"> Dominate</span> your industry.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {[
              { number: '500+', label: 'AI Models Deployed' },
              { number: '99.9%', label: 'Uptime Guarantee' },
              { number: '50M+', label: 'Data Points Processed' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-neon-blue">{stat.number}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group bg-gradient-to-r from-neon-blue to-neon-purple px-8 py-4 rounded-full text-white font-semibold text-lg hover:shadow-2xl hover:shadow-neon-blue/50 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
              <span>Start Your AI Journey</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="holographic px-8 py-4 rounded-full text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 border border-neon-blue/50">
              Watch Demo
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-neon-blue/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-neon-blue rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Animated Orbs */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-neon-blue/20 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-neon-purple/20 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-r from-neon-pink/10 to-neon-green/10 rounded-full blur-3xl animate-pulse delay-2000" />
    </section>
  )
}

export default Hero