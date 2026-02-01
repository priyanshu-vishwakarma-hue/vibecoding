'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Mail, Lock, User, Phone } from 'lucide-react'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem('meraz_user', JSON.stringify({ name: 'John Doe', email: 'john@example.com' }))
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-morphism rounded-2xl p-8 border border-cyber-500/20"
      >
        <h2 className="font-orbitron text-4xl font-black text-center mb-2">
          <span className="molten-text">{isLogin ? 'Welcome' : 'Join'}</span>{' '}
          <span className="cyber-text">Back</span>
        </h2>
        <p className="text-center text-gray-400 mb-8">
          {isLogin ? 'Enter the forge' : 'Create your account'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <InputField icon={<User />} type="text" placeholder="Full Name" />
          )}
          <InputField icon={<Mail />} type="email" placeholder="Email" />
          {!isLogin && (
            <InputField icon={<Phone />} type="tel" placeholder="Phone Number" />
          )}
          <InputField icon={<Lock />} type="password" placeholder="Password" />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-molten-500 to-cyber-500 rounded-lg font-space uppercase tracking-wider hover:from-molten-600 hover:to-cyber-600 transition-all"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-gray-400 hover:text-cyber-500"
          >
            {isLogin ? "Don't have an account? " : 'Already registered? '}
            <span className="text-cyber-500 font-semibold">
              {isLogin ? 'Sign Up' : 'Login'}
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function InputField({
  icon,
  type,
  placeholder,
}: {
  icon: React.ReactNode
  type: string
  placeholder: string
}) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        {icon}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        required
        className="w-full pl-12 pr-4 py-3 bg-steel-800 border border-cyber-500/30 rounded-lg focus:outline-none focus:border-molten-500 transition-colors"
      />
    </div>
  )
}
