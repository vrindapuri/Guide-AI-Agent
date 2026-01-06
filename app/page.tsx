import ChatBot from '@/components/ChatBot'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              UPMENTOR-X
            </h1>
            <p className="text-gray-600">
              AI-powered career guidance and mentorship
            </p>
          </div>
          <ChatBot />
        </div>
      </div>
    </main>
  )
}

