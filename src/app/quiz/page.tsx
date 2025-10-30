'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Brain, Clock, Coins, ChevronRight, Filter } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import { quizCategories, sampleQuizzes } from '@/lib/quiz'
import { useAccount } from 'wagmi'

export default function QuizPage() {
  const { isConnected } = useAccount()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')

  const filteredQuizzes = sampleQuizzes.filter((quiz) => {
    const categoryMatch = selectedCategory === 'all' || quiz.category === selectedCategory
    const difficultyMatch = selectedDifficulty === 'all' || quiz.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-400 bg-green-500/10 border-green-500/30'
      case 'intermediate':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30'
      case 'advanced':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/30'
      case 'expert':
        return 'text-red-400 bg-red-500/10 border-red-500/30'
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/30'
    }
  }

  return (
    <div className="min-h-screen bg-cyber-grid">
      <Navbar />

      <div className="pt-24 px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Choose Your Quiz</span>
            </h1>
            <p className="text-xl text-gray-400">
              Test your knowledge, stake tokens, and earn rewards
            </p>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Categories
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`glass-card p-4 text-center transition-all ${
                  selectedCategory === 'all'
                    ? 'glow-border'
                    : 'hover:border-white/30'
                }`}
              >
                <div className="text-2xl mb-2">🎯</div>
                <div className="text-sm font-semibold">All Quizzes</div>
              </button>
              {quizCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`glass-card p-4 text-center transition-all ${
                    selectedCategory === category.id
                      ? 'glow-border'
                      : 'hover:border-white/30'
                  }`}
                >
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <div className="text-sm font-semibold">{category.name}</div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Difficulty Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex gap-3">
              {['all', 'beginner', 'intermediate', 'advanced', 'expert'].map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  className={`px-4 py-2 rounded-lg capitalize transition-all ${
                    selectedDifficulty === difficulty
                      ? 'bg-primary-500 text-white'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Quiz List */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredQuizzes.map((quiz, index) => (
              <motion.div
                key={quiz.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={isConnected ? `/quiz/${quiz.id}` : '#'}>
                  <div className="glass-card p-6 h-full hover:glow-border transition-all cursor-pointer group">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`px-3 py-1 rounded-lg text-xs font-semibold border ${getDifficultyColor(
                          quiz.difficulty
                        )}`}
                      >
                        {quiz.difficulty}
                      </div>
                      <div className="text-2xl">
                        {quizCategories.find((c) => c.id === quiz.category)?.icon}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                      {quiz.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {quiz.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                      <div className="flex items-center">
                        <Brain className="w-4 h-4 mr-1" />
                        {quiz.questions.length} questions
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {quiz.estimatedTime} min
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex items-center text-accent-gold">
                        <Coins className="w-5 h-5 mr-2" />
                        <span className="font-bold">{quiz.requiredStake} QUIZ</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-primary-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {filteredQuizzes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No quizzes found for selected filters</p>
            </div>
          )}

          {!isConnected && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 mt-8 text-center border-2 border-yellow-500/30"
            >
              <p className="text-yellow-400 font-semibold">
                ⚠️ Connect your wallet to start taking quizzes
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
