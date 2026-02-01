import Hero from '@/components/Hero'
import VibeMeter from '@/components/VibeMeter'
import Link from 'next/link'
import { Zap, Users, Trophy, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Hero />
      
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-orbitron text-5xl font-bold text-center mb-12">
            <span className="molten-text">About</span>{' '}
            <span className="cyber-text">MERAZ</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                MERAZ is where <span className="text-molten-500 font-semibold">tradition meets innovation</span>, 
                forged in the heart of India's steel capital. IIT Bhilai's annual techno-cultural festival 
                brings together 5000+ students from across the nation for three days of 
                <span className="text-cyber-500 font-semibold"> explosive creativity</span>.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                From combat robotics to classical fusion dance, AI hackathons to EDM pronites, 
                MERAZ is an <span className="text-molten-500 font-semibold">industrial symphony</span> of 
                technology, culture, and pure adrenaline.
              </p>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cyber-500 hover:bg-cyber-600 rounded-lg font-space uppercase"
              >
                <Sparkles className="w-5 h-5" />
                Explore Events
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <StatCard icon={<Users />} value="5000+" label="Participants" />
              <StatCard icon={<Trophy />} value="₹10L+" label="Prize Pool" />
              <StatCard icon={<Zap />} value="50+" label="Events" />
              <StatCard icon={<Sparkles />} value="3" label="Days" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <VibeMeter />
      </section>

      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-molten-500/10 to-cyber-500/10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-orbitron text-5xl md:text-6xl font-black mb-6">
            Ready to Be <span className="molten-text">Forged?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Register now and claim your spot in India's most electrifying tech-cultural festival
          </p>
          <Link
            href="/auth"
            className="inline-block px-12 py-4 bg-molten-500 hover:bg-molten-600 rounded-lg font-space text-xl uppercase tracking-wider animate-molten-pulse"
          >
            Register Now
          </Link>
        </div>
      </section>
    </>
  )
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="glass-morphism rounded-xl p-6 text-center border border-cyber-500/20 hover:border-molten-500 transition-all">
      <div className="text-molten-500 mb-3 flex justify-center">{icon}</div>
      <div className="font-orbitron text-3xl font-bold mb-2">{value}</div>
      <div className="font-space text-sm text-gray-400 uppercase">{label}</div>
    </div>
  )
}
