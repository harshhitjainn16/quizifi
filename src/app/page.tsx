'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Zap, Trophy, Coins, Sparkles, ArrowRight, Shield, Users, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { useAccount } from 'wagmi'

export default function Home() {
  const { isConnected } = useAccount()
  const [stats, setStats] = useState({
    totalPlayers: 12847,
    totalRewards: 45623,
    quizzesTaken: 89234,
  })

  return (
    <div className="min-h-screen bg-cyber-grid">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-300">Powered by Web3 & AI</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              Learn, Compete,{' '}
              <span className="gradient-text">Earn Crypto</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Stake tokens, test your knowledge, and earn rewards. Get NFT badges for achievements 
              and climb the leaderboard in the ultimate Web3 quiz platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={isConnected ? "/quiz" : "#"}>
                <button className="btn-primary group">
                  Start Learning
                  <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/leaderboard">
                <button className="btn-secondary">
                  View Leaderboard
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
          >
            {[
              { icon: Users, label: 'Active Players', value: stats.totalPlayers.toLocaleString() },
              { icon: Coins, label: 'Rewards Distributed', value: `${stats.totalRewards.toLocaleString()} QUIZ` },
              { icon: TrendingUp, label: 'Quizzes Taken', value: stats.quizzesTaken.toLocaleString() },
            ].map((stat, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <stat.icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Why QuizFi?</h2>
            <p className="text-gray-400 text-lg">Learn while earning real rewards</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Stake & Play',
                description: 'Stake tokens to play quizzes. Winners take the pot, losers learn for next time.',
                color: 'text-yellow-400',
              },
              {
                icon: Coins,
                title: 'Earn Rewards',
                description: 'Get QUIZ tokens for correct answers. Build streaks for bonus multipliers.',
                color: 'text-primary-400',
              },
              {
                icon: Trophy,
                title: 'NFT Achievements',
                description: 'Unlock unique NFT badges for milestones. Show off your knowledge!',
                color: 'text-accent-purple',
              },
              {
                icon: Shield,
                title: 'Blockchain Secured',
                description: 'All rewards and NFTs are secured on-chain. Transparent and fair.',
                color: 'text-green-400',
              },
              {
                icon: Sparkles,
                title: 'AI-Powered',
                description: 'Dynamic difficulty adjustment and personalized quiz recommendations.',
                color: 'text-accent-pink',
              },
              {
                icon: Users,
                title: 'Global Leaderboard',
                description: 'Compete with players worldwide. Top earners get special rewards.',
                color: 'text-orange-400',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 hover:glow-border transition-all duration-300"
              >
                <feature.icon className={`w-12 h-12 ${feature.color} mb-4`} />
                <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center glow-border"
          >
            <Trophy className="w-16 h-16 text-accent-gold mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">Ready to Start Earning?</h2>
            <p className="text-gray-300 text-lg mb-8">
              Connect your wallet and start your learning journey today!
            </p>
            <Link href="/quiz">
              <button className="btn-primary text-lg px-8 py-4">
                Launch App
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
