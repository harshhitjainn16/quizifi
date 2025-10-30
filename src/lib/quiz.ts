import { collection, getDocs, doc, getDoc, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from './firebase'

export interface Quiz {
  id: string
  title: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  questions: Question[]
  requiredStake: number
  estimatedTime: number
  description: string
}

export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  points: number
}

export interface Category {
  id: string
  name: string
  description: string
  icon: string
  quizCount: number
}

export const quizCategories: Category[] = [
  {
    id: 'web3',
    name: 'Web3 Fundamentals',
    description: 'Learn blockchain basics, DeFi, and Web3 concepts',
    icon: '🔗',
    quizCount: 0,
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency',
    description: 'Bitcoin, Ethereum, and altcoin knowledge',
    icon: '₿',
    quizCount: 0,
  },
  {
    id: 'solidity',
    name: 'Solidity & Smart Contracts',
    description: 'Master smart contract development',
    icon: '📝',
    quizCount: 0,
  },
  {
    id: 'defi',
    name: 'DeFi Protocols',
    description: 'Understand DeFi mechanisms and protocols',
    icon: '🏦',
    quizCount: 0,
  },
  {
    id: 'nft',
    name: 'NFTs & Digital Assets',
    description: 'Non-fungible tokens and digital ownership',
    icon: '🎨',
    quizCount: 0,
  },
  {
    id: 'security',
    name: 'Blockchain Security',
    description: 'Security best practices and common vulnerabilities',
    icon: '🔒',
    quizCount: 0,
  },
]

// Sample quiz data (in production, this would come from Firebase)
export const sampleQuizzes: Quiz[] = [
  {
    id: 'web3-basics-1',
    title: 'Web3 Fundamentals',
    category: 'web3',
    difficulty: 'beginner',
    requiredStake: 10,
    estimatedTime: 5,
    description: 'Test your knowledge of basic Web3 concepts',
    questions: [
      {
        id: 'q1',
        question: 'What does "Web3" refer to?',
        options: [
          'The third version of the World Wide Web',
          'A decentralized internet built on blockchain technology',
          'A new web browser',
          'A social media platform',
        ],
        correctAnswer: 1,
        explanation: 'Web3 refers to a decentralized internet built on blockchain technology, where users have control over their data.',
        points: 10,
      },
      {
        id: 'q2',
        question: 'What is a blockchain?',
        options: [
          'A type of cryptocurrency',
          'A distributed ledger technology',
          'A digital wallet',
          'A mining algorithm',
        ],
        correctAnswer: 1,
        explanation: 'A blockchain is a distributed ledger technology that records transactions across multiple computers.',
        points: 10,
      },
      {
        id: 'q3',
        question: 'What is the primary benefit of decentralization?',
        options: [
          'Faster transaction speeds',
          'Lower costs',
          'No single point of failure and censorship resistance',
          'Better user interface',
        ],
        correctAnswer: 2,
        explanation: 'Decentralization eliminates single points of failure and provides censorship resistance.',
        points: 10,
      },
      {
        id: 'q4',
        question: 'What is a smart contract?',
        options: [
          'A legal document',
          'Self-executing code on the blockchain',
          'A type of cryptocurrency',
          'A wallet application',
        ],
        correctAnswer: 1,
        explanation: 'Smart contracts are self-executing programs that run on the blockchain when predetermined conditions are met.',
        points: 10,
      },
      {
        id: 'q5',
        question: 'Which of these is NOT a Web3 principle?',
        options: [
          'Decentralization',
          'Trustlessness',
          'Centralized control',
          'Permissionless',
        ],
        correctAnswer: 2,
        explanation: 'Web3 is built on principles of decentralization, trustlessness, and permissionless access - not centralized control.',
        points: 10,
      },
    ],
  },
  {
    id: 'solidity-basics-1',
    title: 'Solidity Basics',
    category: 'solidity',
    difficulty: 'intermediate',
    requiredStake: 25,
    estimatedTime: 10,
    description: 'Test your Solidity programming knowledge',
    questions: [
      {
        id: 'q1',
        question: 'What is the correct way to declare a state variable in Solidity?',
        options: [
          'var name = "John";',
          'string name = "John";',
          'let name = "John";',
          'const name = "John";',
        ],
        correctAnswer: 1,
        explanation: 'State variables in Solidity are declared with their type followed by the variable name.',
        points: 10,
      },
      {
        id: 'q2',
        question: 'What does the "payable" keyword do?',
        options: [
          'Makes a function free to call',
          'Allows a function to receive Ether',
          'Increases gas costs',
          'Makes a variable public',
        ],
        correctAnswer: 1,
        explanation: 'The payable keyword allows a function to receive Ether.',
        points: 10,
      },
      {
        id: 'q3',
        question: 'What is the purpose of the "view" modifier?',
        options: [
          'To make state changes',
          'To indicate a function only reads state',
          'To make a function private',
          'To receive payments',
        ],
        correctAnswer: 1,
        explanation: 'The view modifier indicates that a function only reads the blockchain state without modifying it.',
        points: 10,
      },
    ],
  },
]

export async function getQuizzesByCategory(category: string): Promise<Quiz[]> {
  // In production, fetch from Firebase
  // For now, return sample data
  return sampleQuizzes.filter((quiz) => quiz.category === category)
}

export async function getQuizById(id: string): Promise<Quiz | null> {
  // In production, fetch from Firebase
  return sampleQuizzes.find((quiz) => quiz.id === id) || null
}

export async function getAllQuizzes(): Promise<Quiz[]> {
  // In production, fetch from Firebase
  return sampleQuizzes
}
