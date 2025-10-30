'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import { useAccount, useReadContract } from 'wagmi'
import { CONTRACT_ADDRESSES, QUIZ_STAKING_ABI } from '@/lib/contracts'

interface LeaderboardEntry {
  address: string
  totalQuizzes: number
  totalCorrect: number
  totalEarned: number
  currentStreak: number
  bestStreak: number
}

export default function LeaderboardPage() {
  const { address } = useAccount()
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])

  // Mock leaderboard data (in production, fetch from contract events or backend)
  useEffect(() => {
    const mockData: LeaderboardEntry[] = [
      {
        address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        totalQuizzes: 156,
        totalCorrect: 1248,
        totalEarned: 5420,
        currentStreak: 12,
        bestStreak: 28,
      },
      {
        address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEc',
        totalQuizzes: 142,
        totalCorrect: 1134,
        totalEarned: 4890,
        currentStreak: 8,
        bestStreak: 22,
      },
      {
        address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEd',
        totalQuizzes: 128,
        totalCorrect: 998,
        totalEarned: 4320,
        currentStreak: 15,
        bestStreak: 25,
      },
    ]

    setLeaderboard(mockData)
  }, [])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-8 h-8 text-yellow-400" />
      case 2:
        return <Medal className="w-8 h-8 text-gray-400" />
      case 3:
        return <Award className="w-8 h-8 text-orange-600" />
      default:
        return <div className="w-8 h-8 flex items-center justify-center text-gray-400 font-bold">{rank}</div>
    }
  }

  return (
    <div className="min-h-screen bg-cyber-grid">
      <Navbar />

      <div className="pt-24 px-4 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Leaderboard</span>
            </h1>
            <p className="text-xl text-gray-400">Top performers in QuizFi</p>
          </motion.div>

          {/* Top 3 Podium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {leaderboard.slice(0, 3).map((entry, index) => (
              <div
                key={entry.address}
                className={`glass-card p-6 text-center ${
                  index === 0 ? 'md:order-2 glow-border' : index === 1 ? 'md:order-1' : 'md:order-3'
                }`}
              >
                <div className="flex justify-center mb-4">{getRankIcon(index + 1)}</div>
                <div className="font-mono text-sm text-gray-400 mb-2">
                  {entry.address.slice(0, 6)}...{entry.address.slice(-4)}
                </div>
                <div className="text-3xl font-bold gradient-text mb-4">
                  {entry.totalEarned.toLocaleString()} QUIZ
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-gray-400">Quizzes</div>
                    <div className="font-bold text-lg">{entry.totalQuizzes}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-gray-400">Streak</div>
                    <div className="font-bold text-lg">🔥 {entry.currentStreak}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Full Leaderboard Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-white/10">
                  <tr className="text-left">
                    <th className="px-6 py-4 text-gray-400 font-semibold">Rank</th>
                    <th className="px-6 py-4 text-gray-400 font-semibold">Player</th>
                    <th className="px-6 py-4 text-gray-400 font-semibold">Quizzes</th>
                    <th className="px-6 py-4 text-gray-400 font-semibold">Correct</th>
                    <th className="px-6 py-4 text-gray-400 font-semibold">Earned</th>
                    <th className="px-6 py-4 text-gray-400 font-semibold">Streak</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, index) => (
                    <motion.tr
                      key={entry.address}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`border-b border-white/5 hover:bg-white/5 transition-colors ${
                        entry.address.toLowerCase() === address?.toLowerCase()
                          ? 'bg-primary-500/10'
                          : ''
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center">{getRankIcon(index + 1)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-mono">
                          {entry.address.slice(0, 6)}...{entry.address.slice(-4)}
                          {entry.address.toLowerCase() === address?.toLowerCase() && (
                            <span className="ml-2 text-xs bg-primary-500 px-2 py-1 rounded">You</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold">{entry.totalQuizzes}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <TrendingUp className="w-4 h-4 text-green-400 mr-2" />
                          {entry.totalCorrect}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-accent-gold font-bold">
                          {entry.totalEarned.toLocaleString()} QUIZ
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <span className="mr-2">🔥</span>
                          <span className="font-semibold">{entry.currentStreak}</span>
                          <span className="text-xs text-gray-400 ml-1">(best: {entry.bestStreak})</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
