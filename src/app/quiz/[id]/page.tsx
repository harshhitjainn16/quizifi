import { notFound } from 'next/navigation'
import QuizInterface from '@/components/quiz/QuizInterface'
import Navbar from '@/components/layout/Navbar'
import { getQuizById } from '@/lib/quiz'

export default async function QuizDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const quiz = await getQuizById(id)

  if (!quiz) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-cyber-grid">
      <Navbar />
      <QuizInterface quiz={quiz} />
    </div>
  )
}
