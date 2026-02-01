'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, MapPin, Trophy } from 'lucide-react'

interface EventCardProps {
  event: {
    id: string
    category: string
    name: string
    tagline: string
    description: string
    date: string
    venue: string
    prizePool: string
  }
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-morphism rounded-xl p-6 border border-cyber-500/20 hover:border-molten-500 transition-all group"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-orbitron text-2xl font-bold mb-2 group-hover:text-molten-500 transition-colors">
            {event.name}
          </h3>
          <p className="font-space text-sm text-cyber-500 uppercase tracking-wider">
            {event.tagline}
          </p>
        </div>
        <div className="bg-molten-500/20 px-3 py-1 rounded-full">
          <span className="text-xs font-space uppercase text-molten-500">
            {event.category}
          </span>
        </div>
      </div>

      <p className="text-gray-400 mb-4 line-clamp-3">{event.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Calendar className="w-4 h-4 text-cyber-500" />
          {new Date(event.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <MapPin className="w-4 h-4 text-cyber-500" />
          {event.venue}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Trophy className="w-4 h-4 text-molten-500" />
          {event.prizePool}
        </div>
      </div>

      <Link
        href={`/events/${event.category}/${event.id}`}
        className="block w-full py-3 bg-gradient-to-r from-molten-500 to-molten-600 rounded-lg text-center font-space uppercase tracking-wide hover:from-molten-600 hover:to-molten-700 transition-all"
      >
        View Details
      </Link>
    </motion.div>
  )
}
