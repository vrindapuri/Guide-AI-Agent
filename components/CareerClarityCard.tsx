'use client'

import { Check, ArrowRight } from 'lucide-react'

export default function CareerClarityCard() {
  return (
    <div className="border-2 border-orange-500 bg-orange-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="inline-block bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
        🟧 CARD 1 — STARTER
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-1">CAREER CLARITY CALL</h3>
      <p className="text-sm text-gray-600 mb-4">Highest conversion | First booking engine</p>
      <div className="mb-4">
        <span className="text-2xl font-bold text-gray-900">₹599</span>
        <span className="text-gray-600 ml-2">| 30 mins</span>
      </div>
      <div className="mb-4">
        <p className="font-semibold text-gray-800 mb-2">Best for you if:</p>
        <ul className="space-y-1 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You're stuck or confused about your next career move</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You don't know who to ask for honest advice</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>You need clarity, not motivation</span>
          </li>
        </ul>
      </div>
      <div className="mb-6">
        <p className="font-semibold text-gray-800 mb-2">What you get:</p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <Check className="w-5 h-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>1:1 call with a senior professional</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>Clear answers to your questions</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>Direction on what to do next</span>
          </li>
          <li className="flex items-start">
            <Check className="w-5 h-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
            <span>No fluff, no generic gyaan</span>
          </li>
        </ul>
      </div>
      <button
        onClick={() => {
          console.log('Booking: Career Clarity Call')
          window.open('/book?service=Career%20Clarity%20Call', '_blank')
        }}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
      >
        Get Clarity Now
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}

