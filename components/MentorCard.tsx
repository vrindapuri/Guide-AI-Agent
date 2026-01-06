'use client'

import { Star, Users, Briefcase, Award } from 'lucide-react'

interface Mentor {
  id: string
  name: string
  title: string
  company: string
  expertise: string[]
  experience: string
  rating: number
  sessions: number
  bio: string
  specialties: string[]
}

interface MentorCardProps {
  mentor: Mentor
  onBook?: (mentorId: string) => void
}

export default function MentorCard({ mentor, onBook }: MentorCardProps) {
  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-blue-500 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{mentor.name}</h3>
          <p className="text-gray-600 text-sm mb-1">{mentor.title}</p>
          <p className="text-blue-600 text-sm font-medium">{mentor.company}</p>
        </div>
        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-semibold text-gray-900">{mentor.rating}</span>
        </div>
      </div>

      <p className="text-gray-700 text-sm mb-4 line-clamp-2">{mentor.bio}</p>

      <div className="flex items-center gap-4 mb-4 text-xs text-gray-600">
        <div className="flex items-center gap-1">
          <Briefcase className="w-4 h-4" />
          <span>{mentor.experience}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          <span>{mentor.sessions}+ sessions</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {mentor.specialties.slice(0, 3).map((specialty, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-md"
            >
              {specialty}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() => onBook?.(mentor.id)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <Award className="w-4 h-4" />
        Book Session
      </button>
    </div>
  )
}

