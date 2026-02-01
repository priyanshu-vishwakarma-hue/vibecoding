'use client'

import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import CountdownTimer from './CountdownTimer'
import NeuralBackground from './ui/flow-field-background'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Neural Flow Field Background with MERAZ colors */}
      <NeuralBackground 
        className="absolute inset-0"
        color="#FF6B35" // Molten orange - matches MERAZ theme
        trailOpacity={0.08} // Longer trails for dramatic effect
        particleCount={800} // More particles for richness
        speed={0.9} // Slightly slower for elegance
      />
      
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="font-orbitron text-6xl md:text-8xl font-black mb-6">
            <span className="molten-text">MERAZ</span>
            <span className="cyber-text"> 2025</span>
          </h1>
          
          <p className="font-space text-xl md:text-3xl mb-4 text-gray-300">
            Forged in Fire, Powered by Code
          </p>
          
          <p className="text-lg mb-8 text-gray-400">
            IIT Bhilai's Annual Techno-Cultural Festival
          </p>

          <CountdownTimer targetDate="2025-03-15T00:00:00" />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-8 py-4 bg-molten-500 hover:bg-molten-600 rounded-lg font-space uppercase tracking-wider text-lg flex items-center gap-2 mx-auto animate-molten-pulse"
          >
            <Zap className="w-5 h-5" />
            Ignite Your Journey
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-steel-900 to-transparent z-20" />
    </section>
  )
}
