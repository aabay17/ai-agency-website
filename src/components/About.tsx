'use client'

import { Award, Users, Zap, Target, Rocket, Globe, Shield } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Users, number: '100+', label: 'AI Experts', color: 'text-neon-blue' },
    { icon: Award, number: '500+', label: 'Projects Completed', color: 'text-neon-purple' },
    { icon: Globe, number: '50+', label: 'Countries Served', color: 'text-neon-pink' },
    { icon: Rocket, number: '99%', label: 'Client Satisfaction', color: 'text-neon-green' },
  ]

  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We stay at the cutting edge of AI technology, constantly pushing boundaries to deliver tomorrow\'s solutions today.'
    },
    {
      icon: Shield,
      title: 'Ethical AI',
      description: 'Our commitment to responsible AI ensures your solutions are not just powerful, but also ethical and transparent.'
    },
    {
      icon: Zap,
      title: 'Rapid Deployment',
      description: 'From concept to deployment, our streamlined process gets your AI solutions up and running in record time.'
    }
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-white">Leading the</span>
                <br />
                <span className="gradient-text">AI Revolution</span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                We are a team of visionary AI specialists, data scientists, and engineers 
                dedicated to transforming businesses through intelligent automation and 
                cutting-edge artificial intelligence solutions.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-neon-blue transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Stats & Visual */}
          <div className="relative">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="holographic rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <stat.icon className={`w-8 h-8 ${stat.color} group-hover:animate-pulse`} />
                  </div>
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-300 text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Central Visual Element */}
            <div className="relative mx-auto w-64 h-64 flex items-center justify-center">
              {/* Rotating Rings */}
              <div className="absolute inset-0 border-2 border-neon-blue/30 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 border-2 border-neon-purple/30 rounded-full animate-reverse-spin" />
              <div className="absolute inset-8 border-2 border-neon-pink/30 rounded-full animate-spin-slow" />
              
              {/* Center Core */}
              <div className="relative z-10 w-24 h-24 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                <Zap className="w-12 h-12 text-white animate-pulse" />
              </div>

              {/* Floating Dots */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-neon-blue rounded-full animate-pulse"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${i * 45}deg) translateY(-100px) translateX(-50%)`,
                    animationDelay: `${i * 0.2}s`
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-20 text-center">
          <div className="holographic rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-gray-300 mb-6">
              Join hundreds of companies that have already revolutionized their operations with our AI solutions.
            </p>
            <button className="bg-gradient-to-r from-neon-blue to-neon-purple px-8 py-3 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 transform hover:scale-105">
              Schedule a Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About