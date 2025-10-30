'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAccount, useDisconnect, useConnect } from 'wagmi'
import { Menu, X, Wallet, Trophy, BookOpen, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const { connect, connectors } = useConnect()

  const handleConnect = () => {
    const injectedConnector = connectors.find((c) => c.id === 'injected')
    if (injectedConnector) {
      connect({ connector: injectedConnector })
    }
  }

  return (
    <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold gradient-text">QuizFi</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/quiz"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              <span>Quizzes</span>
            </Link>
            <Link
              href="/leaderboard"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <Trophy className="w-5 h-5" />
              <span>Leaderboard</span>
            </Link>
            <Link
              href="/profile"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <User className="w-5 h-5" />
              <span>Profile</span>
            </Link>
          </div>

          {/* Wallet Connection */}
          <div className="hidden md:flex items-center space-x-4">
            {isConnected ? (
              <>
                <div className="glass-card px-4 py-2 border border-primary-500/30">
                  <div className="text-xs text-gray-400">Connected</div>
                  <div className="text-sm font-mono text-white">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </div>
                </div>
                <button onClick={() => disconnect()} className="btn-secondary py-2">
                  Disconnect
                </button>
              </>
            ) : (
              <button onClick={handleConnect} className="btn-primary">
                <Wallet className="w-4 h-4 mr-2 inline-block" />
                Connect Wallet
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                href="/quiz"
                className="flex items-center space-x-2 text-gray-300 hover:text-white py-2"
              >
                <BookOpen className="w-5 h-5" />
                <span>Quizzes</span>
              </Link>
              <Link
                href="/leaderboard"
                className="flex items-center space-x-2 text-gray-300 hover:text-white py-2"
              >
                <Trophy className="w-5 h-5" />
                <span>Leaderboard</span>
              </Link>
              <Link
                href="/profile"
                className="flex items-center space-x-2 text-gray-300 hover:text-white py-2"
              >
                <User className="w-5 h-5" />
                <span>Profile</span>
              </Link>
              
              <div className="pt-4 border-t border-white/10">
                {isConnected ? (
                  <>
                    <div className="glass-card px-4 py-2 mb-2">
                      <div className="text-xs text-gray-400">Connected</div>
                      <div className="text-sm font-mono">
                        {address?.slice(0, 6)}...{address?.slice(-4)}
                      </div>
                    </div>
                    <button onClick={() => disconnect()} className="btn-secondary w-full">
                      Disconnect
                    </button>
                  </>
                ) : (
                  <button onClick={handleConnect} className="btn-primary w-full">
                    <Wallet className="w-4 h-4 mr-2 inline-block" />
                    Connect Wallet
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
