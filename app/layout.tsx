import type { Metadata } from 'next'
import { Inter, Orbitron, Space_Grotesk } from 'next/font/google'
import '../styles/globals.css'
import Navigation from '@/components/Navigation'
import SparkCursor from '@/components/SparkCursor'
import ChatBot from '@/components/ChatBot'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })

export const metadata: Metadata = {
  title: 'MERAZ 2025 | Forged in Fire, Powered by Code',
  description: 'IIT Bhilai\'s Annual Techno-Cultural Festival - Industrial Futurism Theme',
  keywords: 'MERAZ, IIT Bhilai, tech fest, cultural fest, industrial futurism',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable} ${spaceGrotesk.variable}`}>
      <body className="font-inter bg-steel-900 text-white">
        <div className="industrial-grid min-h-screen">
          <Navigation />
          <main>{children}</main>
          <SparkCursor />
          <ChatBot />
        </div>
      </body>
    </html>
  )
}
