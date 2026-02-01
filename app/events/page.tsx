'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import EventCard from '@/components/EventCard'
import eventsData from '@/lib/events.json'

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredEvents =
    selectedCategory === 'all'
      ? eventsData.events
      : eventsData.events.filter((e) => e.category === selectedCategory)

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-orbitron text-6xl font-black text-center mb-4"
        >
          <span className="molten-text">Explore</span>{' '}
          <span className="cyber-text">Events</span>
        </motion.h1>
        
        <p className="text-center text-gray-400 mb-12 text-lg">
          50+ events across 5 categories. Choose your battlefield.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <CategoryButton
            active={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
          >
            All Events
          </CategoryButton>
          {eventsData.categories.map((cat) => (
            <CategoryButton
              key={cat.id}
              active={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.icon} {cat.name}
            </CategoryButton>
          ))}
        </div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function CategoryButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode
  active: boolean
  onClick: () => void
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-space uppercase text-sm tracking-wide transition-all ${
        active
          ? 'bg-gradient-to-r from-molten-500 to-cyber-500 text-white'
          : 'glass-morphism border border-cyber-500/20 hover:border-molten-500'
      }`}
    >
      {children}
    </motion.button>
  )
}
