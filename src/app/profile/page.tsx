'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Trophy, Flame, Coins, Award, TrendingUp, Download } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import { useAccount, useReadContract, useWriteContract } from 'wagmi'
import { CONTRACT_ADDRESSES, QUIZ_STAKING_ABI, QUIZ_TOKEN_ABI, QUIZ_NFT_ABI } from '@/lib/contracts'
import { formatEther } from 'viem'
import { toast } from 'sonner'

export default function ProfilePage() {
  const { address, isConnected } = useAccount()
  const [activeTab, setActiveTab] = useState<'stats' | 'nfts'>('stats')

  // Read player stats
  const { data: playerStats } = useReadContract({
    address: CONTRACT_ADDRESSES.QUIZ_STAKING,
    abi: QUIZ_STAKING_ABI,
    functionName: 'getPlayerStats',
    args: address ? [address] : undefined,
  })

  // Read pending rewards
  const { data: pendingRewards } = useReadContract({
    address: CONTRACT_ADDRESSES.QUIZ_STAKING,
    abi: QUIZ_STAKING_ABI,
    functionName: 'getPendingRewards',
    args: address ? [address] : undefined,
  })

  // Read token balance
  const { data: tokenBalance } = useReadContract({
    address: CONTRACT_ADDRESSES.QUIZ_TOKEN,
    abi: QUIZ_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  })

  // Read NFT badges
  const { data: userBadges } = useReadContract({
    address: CONTRACT_ADDRESSES.QUIZ_NFT,
    abi: QUIZ_NFT_ABI,
    functionName: 'getUserBadges',
    args: address ? [address] : undefined,
  })

  // Claim rewards
  const { writeContract: claimRewards } = useWriteContract()

  const handleClaimRewards = async () => {
    try {
      toast.info('Claiming rewards...')
      await claimRewards({
        address: CONTRACT_ADDRESSES.QUIZ_STAKING,
        abi: QUIZ_STAKING_ABI,
        functionName: 'claimRewards',
      })
      toast.success('Rewards claimed successfully!')
    } catch (error) {
      console.error('Error claiming rewards:', error)
      toast.error('Failed to claim rewards')
    }
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-cyber-grid">
        <Navbar />
        <div className="pt-24 px-4 pb-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-card p-12">
              <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
              <p className="text-gray-400">Please connect your wallet to view your profile</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const stats = playerStats
    ? {
        totalQuizzes: Number(playerStats[0]),
        totalCorrect: Number(playerStats[1]),
        totalEarned: Number(playerStats[2]),
        currentStreak: Number(playerStats[3]),
        bestStreak: Number(playerStats[5]),
      }
    : {
        totalQuizzes: 0,
        totalCorrect: 0,
        totalEarned: 0,
        currentStreak: 0,
        bestStreak: 0,
      }

  const badges = userBadges ? Array.from(userBadges) : []

  return (
    <div className="min-h-screen bg-cyber-grid">
      <Navbar />

      <div className="pt-24 px-4 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 mb-8"
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-purple rounded-2xl flex items-center justify-center text-4xl">
                👤
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">Your Profile</h1>
                <p className="text-gray-400 font-mono mb-4">
                  {address?.slice(0, 10)}...{address?.slice(-8)}
                </p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <div className="glass-card px-4 py-2">
                    <div className="text-xs text-gray-400">Token Balance</div>
                    <div className="text-lg font-bold text-accent-gold">
                      {tokenBalance ? formatEther(tokenBalance as bigint) : '0'} QUIZ
                    </div>
                  </div>
                  <div className="glass-card px-4 py-2">
                    <div className="text-xs text-gray-400">Pending Rewards</div>
                    <div className="text-lg font-bold text-primary-400">
                      {pendingRewards ? formatEther(pendingRewards as bigint) : '0'} QUIZ
                    </div>
                  </div>
                </div>
              </div>
              {pendingRewards && Number(pendingRewards) > 0 && (
                <button onClick={handleClaimRewards} className="btn-primary">
                  <Download className="w-4 h-4 mr-2 inline-block" />
                  Claim Rewards
                </button>
              )}
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'stats'
                  ? 'bg-primary-500 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              Statistics
            </button>
            <button
              onClick={() => setActiveTab('nfts')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'nfts'
                  ? 'bg-primary-500 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              NFT Badges ({badges.length})
            </button>
          </div>

          {/* Stats Tab */}
          {activeTab === 'stats' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <Trophy className="w-8 h-8 text-accent-gold" />
                  <div className="text-3xl font-bold">{stats.totalQuizzes}</div>
                </div>
                <h3 className="text-gray-400">Total Quizzes</h3>
              </div>

              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="w-8 h-8 text-green-400" />
                  <div className="text-3xl font-bold">{stats.totalCorrect}</div>
                </div>
                <h3 className="text-gray-400">Correct Answers</h3>
              </div>

              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <Coins className="w-8 h-8 text-accent-gold" />
                  <div className="text-3xl font-bold">{stats.totalEarned}</div>
                </div>
                <h3 className="text-gray-400">Total Earned (QUIZ)</h3>
              </div>

              <div className="glass-card p-6 glow-border">
                <div className="flex items-center justify-between mb-4">
                  <Flame className="w-8 h-8 text-orange-400" />
                  <div className="text-3xl font-bold">🔥 {stats.currentStreak}</div>
                </div>
                <h3 className="text-gray-400">Current Streak</h3>
              </div>

              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <Award className="w-8 h-8 text-accent-purple" />
                  <div className="text-3xl font-bold">{stats.bestStreak}</div>
                </div>
                <h3 className="text-gray-400">Best Streak</h3>
              </div>

              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="w-8 h-8 text-primary-400" />
                  <div className="text-3xl font-bold">
                    {stats.totalQuizzes > 0
                      ? ((stats.totalCorrect / (stats.totalQuizzes * 5)) * 100).toFixed(1)
                      : 0}
                    %
                  </div>
                </div>
                <h3 className="text-gray-400">Accuracy Rate</h3>
              </div>
            </motion.div>
          )}

          {/* NFTs Tab */}
          {activeTab === 'nfts' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {badges.length === 0 ? (
                <div className="glass-card p-12 text-center">
                  <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">No Badges Yet</h3>
                  <p className="text-gray-400">
                    Complete quizzes and achieve milestones to earn NFT badges!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {badges.map((tokenId, index) => (
                    <div key={index} className="glass-card p-6 glow-border">
                      <div className="text-6xl text-center mb-4">🏆</div>
                      <h3 className="font-bold text-center mb-2">Badge #{tokenId.toString()}</h3>
                      <p className="text-sm text-gray-400 text-center">Achievement Unlocked!</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
