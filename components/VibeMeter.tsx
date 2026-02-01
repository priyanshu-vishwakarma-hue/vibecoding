'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function VibeMeter() {
  const [vibe, setVibe] = useState({ score: 0, emoji: '🔥', message: '', trend: 'rising' })

  useEffect(() => {
    const mockData = {
      score: 87,
      emoji: '🔥',
      message: 'The forge is heating up!',
      trend: 'rising',
    }
    
    let current = 0
    const interval = setInterval(() => {
      if (current < mockData.score) {
        current += 2
        setVibe({ ...mockData, score: current })
      } else {
        setVibe(mockData)
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [])

  const circumference = 2 * Math.PI * 120
  const offset = circumference - (vibe.score / 100) * circumference

  return (
    <div className="max-w-2xl mx-auto text-center px-4">
      <h2 className="font-orbitron text-4xl font-bold mb-8">
        <span className="cyber-text">Festival Vibe Meter</span>
      </h2>
      
      <div className="relative inline-block">
        <svg width="300" height="300" className="transform -rotate-90">
          <circle
            cx="150"
            cy="150"
            r="120"
            stroke="#34495E"
            strokeWidth="20"
            fill="none"
          />
          <motion.circle
            cx="150"
            cy="150"
            r="120"
            stroke="url(#moltenGradient)"
            strokeWidth="20"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="moltenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B35" />
              <stop offset="100%" stopColor="#00D9FF" />
            </linearGradient>
          </defs>
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl mb-2">{vibe.emoji}</span>
          <span className="font-orbitron text-5xl font-bold molten-text">
            {vibe.score}%
          </span>
        </div>
      </div>

      <p className="font-space text-2xl mt-8 text-gray-300">{vibe.message}</p>
      <p className="text-cyber-500 uppercase text-sm mt-2">
        Trend: {vibe.trend} ↗
      </p>
    </div>
  )
}
