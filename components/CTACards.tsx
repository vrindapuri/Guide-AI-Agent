'use client'

import { Check, ArrowRight } from 'lucide-react'

interface CTACardProps {
  title: string
  subtitle: string
  price: string
  duration: string
  bestFor: string[]
  benefits: string[]
  ctaText: string
  color: 'orange' | 'blue' | 'yellow'
  badge?: string
}

const CTACard = ({
  title,
  subtitle,
  price,
  duration,
  bestFor,
  benefits,
  ctaText,
  color,
  badge,
}: CTACardProps) => {
  const colorClasses = {
    orange: {
      border: 'border-orange-500',
      bg: 'bg-orange-50',
      text: 'text-orange-600',
      button: 'bg-orange-500 hover:bg-orange-600 text-white',
      badge: 'bg-orange-100 text-orange-800',
    },
    blue: {
      border: 'border-blue-500',
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      button: 'bg-blue-500 hover:bg-blue-600 text-white',
      badge: 'bg-blue-100 text-blue-800',
    },
    yellow: {
      border: 'border-yellow-500',
      bg: 'bg-yellow-50',
      text: 'text-yellow-700',
      button: 'bg-yellow-500 hover:bg-yellow-600 text-white',
      badge: 'bg-yellow-100 text-yellow-800',
    },
  }

  const colors = colorClasses[color]

  return (
    <div
      className={`border-2 ${colors.border} ${colors.bg} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}
    >
      {badge && (
        <div
          className={`inline-block ${colors.badge} text-xs font-semibold px-3 py-1 rounded-full mb-3`}
        >
          {badge}
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{subtitle}</p>
      <div className="mb-4">
        <span className="text-2xl font-bold text-gray-900">{price}</span>
        <span className="text-gray-600 ml-2">| {duration}</span>
      </div>
      <div className="mb-4">
        <p className="font-semibold text-gray-800 mb-2">Best for you if:</p>
        <ul className="space-y-1 text-sm text-gray-700">
          {bestFor.map((item, index) => (
            <li key={index} className="flex items-start">
              <span className="mr-2">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-6">
        <p className="font-semibold text-gray-800 mb-2">What you get:</p>
        <ul className="space-y-2 text-sm text-gray-700">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-start">
              <Check className={`w-5 h-5 ${colors.text} mr-2 flex-shrink-0 mt-0.5`} />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={() => {
          // TODO: Integrate with booking system
          console.log(`Booking: ${title}`)
          // You can add navigation or modal here
          window.open(`/book?service=${encodeURIComponent(title)}`, '_blank')
        }}
        className={`w-full ${colors.button} font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg`}
      >
        {ctaText}
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}

export default function CTACards() {
  const cards: CTACardProps[] = [
    {
      title: 'CAREER CLARITY CALL',
      subtitle: 'Highest conversion | First booking engine',
      price: '₹599',
      duration: '30 mins',
      bestFor: [
        "You're stuck or confused about your next career move",
        "You don't know who to ask for honest advice",
        'You need clarity, not motivation',
      ],
      benefits: [
        '1:1 call with a senior professional',
        'Clear answers to your questions',
        'Direction on what to do next',
        'No fluff, no generic gyaan',
      ],
      ctaText: 'Get Clarity Now',
      color: 'orange',
      badge: '🟧 CARD 1 — STARTER',
    },
    {
      title: 'ROLE / CAREER TRANSITION',
      subtitle: 'Mid-funnel | Transition & growth',
      price: '₹999 – ₹1,999',
      duration: '45–60 mins',
      bestFor: [
        "You're planning a job switch or promotion",
        'You want to move roles, industries, or leadership levels',
        "You don't want to make a costly wrong move",
      ],
      benefits: [
        "Guidance from someone who's done it",
        'What skills actually matter',
        'What to avoid (mistakes others made)',
        '30–60 day action roadmap',
      ],
      ctaText: "Talk to a Mentor Who's Been There",
      color: 'blue',
      badge: '🟦 CARD 2 — GUIDED',
    },
    {
      title: 'FOUNDER & LEADERSHIP ADVISORY',
      subtitle: 'Premium | Founders & leaders',
      price: '₹3,499+',
      duration: '60 mins',
      bestFor: [
        "You're a founder, CXO, or senior leader",
        'You need a safe, confidential sounding board',
        "You're dealing with complex decisions alone",
      ],
      benefits: [
        'Strategic, experience-led advice',
        'Perspective on people, growth & decisions',
        'No consulting decks — real conversation',
        'Confidential & judgement-free',
      ],
      ctaText: 'Book a Private Advisory Call',
      color: 'yellow',
      badge: '🟨 CARD 3 — ADVISORY',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Explore Our Services
        </h3>
        <p className="text-gray-600">
          Choose the right mentorship option for your career journey
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <CTACard key={index} {...card} />
        ))}
      </div>
    </div>
  )
}

