'use client'

import { Check, ArrowRight } from 'lucide-react'

export default function TransitionCard() {
  return (
    <div className="border-2 border-blue-500 bg-blue-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
        🟦 CARD 2 — GUIDED
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-1">ROLE / CAREER TRANSITION</h3>
      <p className="text-sm text-gray-600 mb-4">Mid-funnel | Transition & growth</p>
      <div className="mb-4">
        <span className="text-2xl font-bold text-gray-900">₹999 – ₹1,999</span>
        <span className="text-gray-600 ml-2">| 45–60 mins</span>
      </div>
      <div className="mb-4">
        <p className="font-semibold text-gray-800 mb-2">Best for you if:</p>
        <ul className="space-y-1 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You're planning a job switch or promotion</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You want to move roles, industries, or leadership levels</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You don't want to make a costly wrong move</span>
          </li>
        </ul>
      </div>
      <div className="mb-6">
        <p className="font-semibold text-gray-800 mb-2">What you get:</p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <Check className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>Guidance from someone who's done it</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>What skills actually matter</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>What to avoid (mistakes others made)</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>30–60 day action roadmap</span>
          </li>
        </ul>
      </div>
      <button
        onClick={() => {
          console.log('Booking: Role / Career Transition')
          window.open('/book?service=Role%20Career%20Transition', '_blank')
        }}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
      >
        Talk to a Mentor Who's Been There
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}

