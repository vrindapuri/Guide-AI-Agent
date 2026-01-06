import { NextRequest, NextResponse } from 'next/server'
import { fetchMentorsFromDB } from '@/lib/db'
import { findMatchingMentors } from '@/lib/mentors'

/**
 * API endpoint to fetch mentors from database
 * GET /api/mentors - Get all mentors
 * POST /api/mentors - Get matching mentors based on query
 */
export async function GET(request: NextRequest) {
  try {
    const mentors = await fetchMentorsFromDB()
    return NextResponse.json({ mentors, count: mentors.length })
  } catch (error) {
    console.error('Error fetching mentors:', error)
    return NextResponse.json(
      { error: 'Failed to fetch mentors', mentors: [] },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { goals, skills } = await request.json()
    
    // Fetch all mentors from database
    const allMentors = await fetchMentorsFromDB()
    
    if (allMentors.length === 0) {
      return NextResponse.json({
        mentors: [],
        message: 'No mentors found in database',
      })
    }
    
    // Find matching mentors using the matching algorithm
    const matchingMentors = findMatchingMentors(
      goals || '',
      skills || '',
      allMentors
    )
    
    return NextResponse.json({
      mentors: matchingMentors,
      count: matchingMentors.length,
      total: allMentors.length,
    })
  } catch (error) {
    console.error('Error finding matching mentors:', error)
    return NextResponse.json(
      { error: 'Failed to find matching mentors', mentors: [] },
      { status: 500 }
    )
  }
}

