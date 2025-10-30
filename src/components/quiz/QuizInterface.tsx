'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Brain, Coins, ArrowLeft, Check, X, Clock } from 'lucide-react'
import { useAccount, useWriteContract, useReadContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'
import { toast } from 'sonner'
import { Quiz, Question } from '@/lib/quiz'
import { CONTRACT_ADDRESSES, QUIZ_STAKING_ABI, QUIZ_TOKEN_ABI } from '@/lib/contracts'

interface QuizInterfaceProps {
  quiz: Quiz
}

export default function QuizInterface({ quiz }: QuizInterfaceProps) {
  const router = useRouter()
  const { address, isConnected } = useAccount()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)
  const [timeLeft, setTimeLeft] = useState(quiz.estimatedTime * 60)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [quizStarted, setQuizStarted] = useState(false)

  const { writeContract: approveTokens, data: approveHash } = useWriteContract()
  const { writeContract: startQuiz, data: startHash } = useWriteContract()
  const { writeContract: completeQuiz, data: completeHash } = useWriteContract()

  const { isLoading: isApproving } = useWaitForTransactionReceipt({
    hash: approveHash,
  })

  const { isLoading: isStarting } = useWaitForTransactionReceipt({
    hash: startHash,
  })

  // Timer
  useEffect(() => {
    if (quizStarted && timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !showResult) {
      handleSubmit()
    }
  }, [timeLeft, quizStarted, showResult])

  const handleStartQuiz = async () => {
    if (!isConnected || !address) {
      toast.error('Please connect your wallet')
      return
    }

    try {
      const stakeAmount = parseEther(quiz.requiredStake.toString())

      // Step 1: Approve tokens
      toast.info('Approving tokens...')
      await approveTokens({
        address: CONTRACT_ADDRESSES.QUIZ_TOKEN,
        abi: QUIZ_TOKEN_ABI,
        functionName: 'approve',
        args: [CONTRACT_ADDRESSES.QUIZ_STAKING, stakeAmount],
      })

      // Step 2: Start quiz
      toast.info('Starting quiz...')
      const result = await startQuiz({
        address: CONTRACT_ADDRESSES.QUIZ_STAKING,
        abi: QUIZ_STAKING_ABI,
        functionName: 'startQuiz',
        args: [stakeAmount],
      })

      setQuizStarted(true)
      toast.success('Quiz started! Good luck!')
    } catch (error) {
      console.error('Error starting quiz:', error)
      toast.error('Failed to start quiz. Please try again.')
    }
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleNext = () => {
    if (selectedAnswer !== null) {
      setAnswers([...answers, selectedAnswer])
      setSelectedAnswer(null)

      if (currentQuestion < quiz.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        handleSubmit()
      }
    }
  }

  const handleSubmit = async () => {
    const finalAnswers = selectedAnswer !== null ? [...answers, selectedAnswer] : answers
    const correctCount = finalAnswers.filter(
      (answer, index) => answer === quiz.questions[index].correctAnswer
    ).length

    setShowResult(true)

    // Submit to blockchain
    if (sessionId) {
      try {
        await completeQuiz({
          address: CONTRACT_ADDRESSES.QUIZ_STAKING,
          abi: QUIZ_STAKING_ABI,
          functionName: 'completeQuiz',
          args: [sessionId as `0x${string}`, BigInt(correctCount), BigInt(quiz.questions.length)],
        })
        toast.success('Quiz results submitted!')
      } catch (error) {
        console.error('Error submitting quiz:', error)
        toast.error('Failed to submit quiz results')
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen pt-24 px-4 pb-12">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-400 hover:text-white mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Quizzes
          </button>

          <div className="glass-card p-8">
            <div className="flex items-center justify-center w-16 h-16 bg-primary-500/20 rounded-2xl mb-6">
              <Brain className="w-8 h-8 text-primary-400" />
            </div>

            <h1 className="text-3xl font-bold mb-4">{quiz.title}</h1>
            <p className="text-gray-400 mb-6">{quiz.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Questions</div>
                <div className="text-2xl font-bold">{quiz.questions.length}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Time Limit</div>
                <div className="text-2xl font-bold">{quiz.estimatedTime} min</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Difficulty</div>
                <div className="text-2xl font-bold capitalize">{quiz.difficulty}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Required Stake</div>
                <div className="text-2xl font-bold flex items-center">
                  {quiz.requiredStake}
                  <Coins className="w-5 h-5 ml-2 text-accent-gold" />
                </div>
              </div>
            </div>

            <button
              onClick={handleStartQuiz}
              disabled={!isConnected || isApproving || isStarting}
              className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {!isConnected
                ? 'Connect Wallet to Start'
                : isApproving
                ? 'Approving...'
                : isStarting
                ? 'Starting...'
                : `Stake ${quiz.requiredStake} QUIZ & Start`}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (showResult) {
    const correctCount = answers.filter(
      (answer, index) => answer === quiz.questions[index].correctAnswer
    ).length
    const percentage = (correctCount / quiz.questions.length) * 100

    return (
      <div className="min-h-screen pt-24 px-4 pb-12">
        <div className="max-w-2xl mx-auto">
          <div className="glass-card p-8 text-center">
            <div className="text-6xl mb-4">
              {percentage === 100 ? '🏆' : percentage >= 70 ? '🎉' : percentage >= 50 ? '👍' : '📚'}
            </div>
            <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
            <div className="text-5xl font-bold gradient-text mb-6">
              {correctCount}/{quiz.questions.length}
            </div>
            <p className="text-xl text-gray-300 mb-8">
              You scored {percentage.toFixed(0)}%
            </p>

            <div className="space-y-4 mb-8">
              {quiz.questions.map((question, index) => (
                <div
                  key={index}
                  className={`bg-white/5 rounded-xl p-4 border-2 ${
                    answers[index] === question.correctAnswer
                      ? 'border-green-500'
                      : 'border-red-500'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-semibold mb-2">{question.question}</p>
                      <p className="text-sm text-gray-400">
                        Your answer: {question.options[answers[index]]}
                      </p>
                      {answers[index] !== question.correctAnswer && (
                        <p className="text-sm text-green-400">
                          Correct: {question.options[question.correctAnswer]}
                        </p>
                      )}
                    </div>
                    {answers[index] === question.correctAnswer ? (
                      <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
                    ) : (
                      <X className="w-6 h-6 text-red-500 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button onClick={() => router.push('/quiz')} className="btn-secondary flex-1">
                More Quizzes
              </button>
              <button onClick={() => router.push('/profile')} className="btn-primary flex-1">
                View Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const question = quiz.questions[currentQuestion]

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>
              Question {currentQuestion + 1} of {quiz.questions.length}
            </span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {formatTime(timeLeft)}
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
              className="bg-gradient-to-r from-primary-600 to-primary-400 h-2 rounded-full"
            />
          </div>
        </div>

        {/* Question Card */}
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8"
        >
          <h2 className="text-2xl font-bold mb-8">{question.question}</h2>

          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selectedAnswer === index
                    ? 'border-primary-500 bg-primary-500/20'
                    : 'border-white/10 bg-white/5 hover:border-white/30'
                }`}
              >
                <div className="flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                      selectedAnswer === index
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-white/30'
                    }`}
                  >
                    {selectedAnswer === index && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Submit Quiz'}
          </button>
        </motion.div>
      </div>
    </div>
  )
}
