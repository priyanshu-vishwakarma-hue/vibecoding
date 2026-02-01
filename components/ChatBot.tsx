'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hey! Need help navigating MERAZ? Ask me anything!' },
  ])
  const [input, setInput] = useState('')

  const faqs = {
    'how to register': 'Click "Register Now" on the homepage, create an account, then browse events and click "Register" on your favorites!',
    'event dates': 'MERAZ 2025 runs from March 15-17, 2025. Check individual event pages for specific timings.',
    'prize money': 'Total prize pool exceeds ₹10 lakhs across 50+ events. Check each event page for details.',
    'accommodation': 'Accommodation will be provided for outstation participants. Details will be sent post-registration.',
    'contact': 'Email us at hello@meraz.in or call +91 98765 43210 for any queries.',
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', text: input }
    setMessages((prev) => [...prev, userMessage])

    const lowerInput = input.toLowerCase()
    let response = "I'm not sure about that. Try asking about registration, events, dates, prizes, or contact info!"

    for (const [key, value] of Object.entries(faqs)) {
      if (lowerInput.includes(key)) {
        response = value
        break
      }
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'bot', text: response }])
    }, 500)

    setInput('')
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-molten-500 rounded-full flex items-center justify-center shadow-lg animate-molten-pulse"
      >
        {isOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[500px] glass-morphism rounded-2xl border border-cyber-500/30 flex flex-col overflow-hidden"
          >
            <div className="bg-gradient-to-r from-molten-500 to-cyber-500 p-4">
              <h3 className="font-orbitron font-bold text-lg">MERAZ Assistant</h3>
              <p className="text-xs opacity-80">Powered by industrial AI</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-molten-500 text-white'
                        : 'bg-steel-700 text-gray-200'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-cyber-500/20 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-steel-800 border border-cyber-500/30 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-molten-500"
              />
              <button
                onClick={handleSend}
                className="bg-molten-500 hover:bg-molten-600 rounded-lg px-4 py-2"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
