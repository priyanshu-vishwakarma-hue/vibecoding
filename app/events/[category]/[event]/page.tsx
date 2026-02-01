'use client'

import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Trophy, Users, Mail, Phone, ArrowLeft } from 'lucide-react'
import eventsData from '@/lib/events.json'

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const event = eventsData.events.find((e) => e.id === params.event)

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-400">Event not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 mb-8 text-cyber-500 hover:text-cyber-400"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Events
        </button>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-morphism rounded-2xl p-8 border border-cyber-500/20"
        >
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="font-orbitron text-5xl font-black mb-2 molten-text">
                  {event.name}
                </h1>
                <p className="font-space text-xl text-cyber-500 uppercase tracking-wider">
                  {event.tagline}
                </p>
              </div>
              <div className="bg-molten-500/20 px-4 py-2 rounded-full">
                <span className="text-sm font-space uppercase text-molten-500">
                  {event.category}
                </span>
              </div>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed">{event.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <DetailCard icon={<Calendar />} label="Date & Time">
              {new Date(event.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}{' '}
              at {event.time}
            </DetailCard>
            <DetailCard icon={<MapPin />} label="Venue">
              {event.venue}
            </DetailCard>
            <DetailCard icon={<Trophy />} label="Prize Pool">
              {event.prizePool}
            </DetailCard>
            <DetailCard icon={<Users />} label="Team Size">
              {event.teamSize}
            </DetailCard>
          </div>

          {event.rules && (
            <div className="mb-8">
              <h3 className="font-orbitron text-2xl font-bold mb-4 cyber-text">Rules</h3>
              <ul className="space-y-2">
                {event.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-molten-500 mt-1">▸</span>
                    <span className="text-gray-300">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mb-8">
            <h3 className="font-orbitron text-2xl font-bold mb-4 cyber-text">Contact</h3>
            <div className="glass-morphism rounded-lg p-4 border border-cyber-500/20">
              <p className="font-semibold mb-2">{event.contact.name}</p>
              <div className="flex items-center gap-2 text-sm text-gray-300 mb-1">
                <Phone className="w-4 h-4 text-molten-500" />
                {event.contact.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Mail className="w-4 h-4 text-molten-500" />
                {event.contact.email}
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-molten-500 to-molten-600 rounded-lg font-space text-lg uppercase tracking-wider hover:from-molten-600 hover:to-molten-700 transition-all animate-molten-pulse"
          >
            Register for {event.name}
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

function DetailCard({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="glass-morphism rounded-lg p-4 border border-cyber-500/20">
      <div className="flex items-center gap-3 mb-2">
        <div className="text-cyber-500">{icon}</div>
        <span className="font-space text-sm uppercase text-gray-400">{label}</span>
      </div>
      <p className="text-lg font-semibold">{children}</p>
    </div>
  )
}
