'use client'

import { Check, ArrowRight } from 'lucide-react'

export default function AdvisoryCard() {
  return (
    <div className="border-2 border-yellow-500 bg-yellow-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
        🟨 CARD 3 — ADVISORY
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-1">FOUNDER & LEADERSHIP ADVISORY</h3>
      <p className="text-sm text-gray-600 mb-4">Premium | Founders & leaders</p>
      <div className="mb-4">
        <span className="text-2xl font-bold text-gray-900">₹3,499+</span>
        <span className="text-gray-600 ml-2">| 60 mins</span>
      </div>
      <div className="mb-4">
        <p className="font-semibold text-gray-800 mb-2">Best for you if:</p>
        <ul className="space-y-1 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You're a founder, CXO, or senior leader</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You need a safe, confidential sounding board</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You're dealing with complex decisions alone</span>
          </li>
        </ul>
      </div>
      <div className="mb-6">
        <p className="font-semibold text-gray-800 mb-2">What you get:</p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <Check className="w-5 h-5 text-yellow-700 mr-2 flex-shrink-0 mt-0.5" />
            <span>Strategic, experience-led advice</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-yellow-700 mr-2 flex-shrink-0 mt-0.5" />
            <span>Perspective on people, growth & decisions</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-yellow-700 mr-2 flex-shrink-0 mt-0.5" />
            <span>No consulting decks — real conversation</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-yellow-700 mr-2 flex-shrink-0 mt-0.5" />
            <span>Confidential & judgement-free</span>
          </li>
        </ul>
      </div>
      <button
        onClick={() => {
          console.log('Booking: Founder & Leadership Advisory')
          window.open('/book?service=Founder%20Leadership%20Advisory', '_blank')
        }}
        className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
      >
        Book a Private Advisory Call
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}

