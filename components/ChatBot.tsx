'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User } from 'lucide-react'
import CTACards from './CTACards'
import MentorCard from './MentorCard'
import CareerClarityCard from './CareerClarityCard'
import TransitionCard from './TransitionCard'
import AdvisoryCard from './AdvisoryCard'
import type { Mentor } from '@/lib/mentors'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ConversationState {
  step: 'greeting' | 'collecting_info' | 'suggesting_mentors' | 'completed'
  goals?: string
  skills?: string
}

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showCTAs, setShowCTAs] = useState(false)
  const [showMentors, setShowMentors] = useState(false)
  const [showClarityCard, setShowClarityCard] = useState(false)
  const [showTransitionCard, setShowTransitionCard] = useState(false)
  const [showAdvisoryCard, setShowAdvisoryCard] = useState(false)
  const [suggestedMentors, setSuggestedMentors] = useState<Mentor[]>([])
  const [conversationState, setConversationState] = useState<ConversationState>({ step: 'greeting' })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initialize with greeting
  useEffect(() => {
    const handleInitialGreeting = async () => {
      setIsLoading(true)
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: '',
            conversationHistory: [],
            conversationState: { step: 'greeting' },
          }),
        })

        const data = await response.json()

        const greetingMessage: Message = {
          id: '1',
          role: 'assistant',
          content: data.response,
          timestamp: new Date(),
        }

        setMessages([greetingMessage])
        setConversationState(data.conversationState || { step: 'greeting' })
      } catch (error) {
        console.error('Error initializing chat:', error)
      } finally {
        setIsLoading(false)
      }
    }

    if (messages.length === 0) {
      handleInitialGreeting()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, showMentors, showClarityCard, showTransitionCard, showAdvisoryCard])


  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setShowCTAs(false)
    setShowMentors(false)
    setShowClarityCard(false)
    setShowTransitionCard(false)
    setShowAdvisoryCard(false)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input,
          conversationHistory: messages,
          conversationState: conversationState,
        }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setConversationState(data.conversationState || conversationState)

      // Show appropriate card based on response
      if (data.shouldShowClarityCard) {
        setShowClarityCard(true)
        setShowTransitionCard(false)
        setShowAdvisoryCard(false)
        setShowMentors(false)
        setShowCTAs(false)
      } else if (data.shouldShowTransitionCard) {
        setShowTransitionCard(true)
        setShowClarityCard(false)
        setShowAdvisoryCard(false)
        setShowMentors(false)
        setShowCTAs(false)
      } else if (data.shouldShowAdvisoryCard) {
        setShowAdvisoryCard(true)
        setShowClarityCard(false)
        setShowTransitionCard(false)
        setShowMentors(false)
        setShowCTAs(false)
      } else if (data.shouldShowMentors && data.mentors) {
        setShowMentors(true)
        setSuggestedMentors(data.mentors)
        setShowClarityCard(false)
        setShowTransitionCard(false)
        setShowAdvisoryCard(false)
        setShowCTAs(false)
      } else if (data.shouldShowCTAs) {
        setShowCTAs(true)
        setShowClarityCard(false)
        setShowTransitionCard(false)
        setShowAdvisoryCard(false)
        setShowMentors(false)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleBookMentor = (mentorId: string) => {
    // TODO: Integrate with booking system
    console.log(`Booking mentor: ${mentorId}`)
    window.open(`/book?mentor=${mentorId}`, '_blank')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] max-h-[800px] bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">Career Advisor</h2>
            <p className="text-sm text-blue-100">Online • Ready to help</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-800 shadow-sm'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message.content}
              </p>
            </div>
            {message.role === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-gray-600" />
              </div>
            )}
          </div>
        ))}

        {/* Career Clarity Card - Show when user needs clarity */}
        {showClarityCard && (
          <div className="mt-6">
            <CareerClarityCard />
          </div>
        )}

        {/* Transition Card - Show when user wants to switch/transition */}
        {showTransitionCard && (
          <div className="mt-6">
            <TransitionCard />
          </div>
        )}

        {/* Advisory Card - Show for founders/leaders */}
        {showAdvisoryCard && (
          <div className="mt-6">
            <AdvisoryCard />
          </div>
        )}

        {/* Suggested Mentors */}
        {showMentors && suggestedMentors.length > 0 && (
          <div className="mt-6">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Top Mentors for You
              </h3>
              <p className="text-gray-600 text-sm">
                Based on what you shared
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {suggestedMentors.map((mentor) => (
                <MentorCard
                  key={mentor.id}
                  mentor={mentor}
                  onBook={handleBookMentor}
                />
              ))}
            </div>
          </div>
        )}

        {/* CTA Cards */}
        {showCTAs && (
          <div className="mt-6">
            <CTACards />
          </div>
        )}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t bg-white p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <Send className="w-5 h-5" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </div>
  )
}

