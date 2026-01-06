import { NextRequest, NextResponse } from 'next/server'
import { findMatchingMentors } from '@/lib/mentors'
import { fetchMentorsFromDB } from '@/lib/db'

interface ConversationState {
  step: 'greeting' | 'collecting_info' | 'suggesting_mentors' | 'completed'
  goals?: string
  skills?: string
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory, conversationState } = await request.json()

    const lowerMessage = message.toLowerCase()
    let state: ConversationState = conversationState || { step: 'greeting' }
    let response = ''
    let shouldShowCTAs = false
    let shouldShowMentors = false
    let shouldShowClarityCard = false
    let shouldShowTransitionCard = false
    let shouldShowAdvisoryCard = false
    let mentors: any[] = []
    
    // Check if user needs clarity/is stuck/confused (Card 1 - Starter)
    const needsClarity = 
      lowerMessage.includes('stuck') ||
      lowerMessage.includes('confused') ||
      lowerMessage.includes('confusion') ||
      lowerMessage.includes('clarity') ||
      lowerMessage.includes('don\'t know') ||
      lowerMessage.includes('dont know') ||
      lowerMessage.includes('not sure') ||
      lowerMessage.includes('unsure') ||
      lowerMessage.includes('lost') ||
      (lowerMessage.includes('help') && (lowerMessage.includes('career') || lowerMessage.includes('next')))
    
    // Check if user wants transition/job switch (Card 2 - Guided)
    const needsTransition = 
      lowerMessage.includes('switch') ||
      lowerMessage.includes('transition') ||
      lowerMessage.includes('change job') ||
      lowerMessage.includes('new job') ||
      lowerMessage.includes('promotion') ||
      lowerMessage.includes('move roles') ||
      lowerMessage.includes('change role') ||
      lowerMessage.includes('change industry') ||
      lowerMessage.includes('career change') ||
      lowerMessage.includes('job change')
    
    // Check if user is founder/leader (Card 3 - Advisory)
    const needsAdvisory = 
      lowerMessage.includes('founder') ||
      lowerMessage.includes('ceo') ||
      lowerMessage.includes('cto') ||
      lowerMessage.includes('cfo') ||
      lowerMessage.includes('cmo') ||
      lowerMessage.includes('cxo') ||
      lowerMessage.includes('executive') ||
      lowerMessage.includes('leader') ||
      lowerMessage.includes('leadership') ||
      lowerMessage.includes('senior leader') ||
      lowerMessage.includes('strategic') ||
      lowerMessage.includes('decision') && lowerMessage.includes('complex')

    // Determine current step and handle conversation flow
    if (state.step === 'greeting') {
      // Initial greeting - ask for both goals and skills in one go
      response = 'Hello! 👋 Welcome to UPMENTOR-X! I\'m here to help you find the perfect mentor.\n\nTell me briefly: What are your career goals and what skills do you have? (You can share both together)'
      state.step = 'collecting_info'
    } else if (needsAdvisory && state.step !== 'suggesting_mentors') {
      // User is founder/leader - show Advisory card
      response = 'Perfect! As a founder or senior leader, you need strategic advice from someone who\'s been there. 🎯\n\nOur **Founder & Leadership Advisory** service is designed for you. It\'s a 60-minute premium session (₹3,499+) where you\'ll get:\n\n✔ Strategic, experience-led advice\n✔ Perspective on people, growth & decisions\n✔ Real conversation (no consulting decks)\n✔ Confidential & judgement-free space\n\nThis is perfect for complex decisions and having a safe sounding board. Would you like to book an advisory call?'
      shouldShowAdvisoryCard = true
      state.step = 'suggesting_mentors'
    } else if (needsTransition && state.step !== 'suggesting_mentors') {
      // User wants transition - show Transition card
      response = 'Great! Planning a career transition is a big decision. You want to make sure you do it right! 🎯\n\nOur **Role/Career Transition** service is perfect for you. It\'s a 45-60 minute session (₹999-₹1,999) where you\'ll get:\n\n✔ Guidance from someone who\'s done it\n✔ What skills actually matter\n✔ What to avoid (mistakes others made)\n✔ 30-60 day action roadmap\n\nThis will help you avoid costly wrong moves. Would you like to talk to a mentor who\'s been there?'
      shouldShowTransitionCard = true
      state.step = 'suggesting_mentors'
    } else if (needsClarity && state.step !== 'suggesting_mentors') {
      // User needs clarity - show Career Clarity Call card
      response = 'I understand you\'re feeling stuck or confused about your career path. That\'s completely normal! 🎯\n\nOur **Career Clarity Call** is perfect for you. It\'s a 30-minute session at ₹599 where you\'ll get:\n\n✔ Clear answers to your questions\n✔ Direction on what to do next\n✔ Honest advice from a senior professional\n✔ No fluff, no generic advice\n\nThis is our highest-converting service and perfect for getting unstuck. Would you like to book a clarity call?'
      shouldShowClarityCard = true
      state.step = 'suggesting_mentors'
    } else if (state.step === 'collecting_info') {
      // User provided goals and/or skills - try to extract both or use the message for both
      // If user hasn't provided both, we'll use the same message for matching
      const userInput = message
      
      // Try to intelligently split or use the whole message for both
      // For simplicity, we'll use the message for both goals and skills matching
      state.goals = userInput
      state.skills = userInput
      
      // Fetch mentors from database and find matches
      const allMentors = await fetchMentorsFromDB()
      const matchingMentors = findMatchingMentors(userInput, userInput, allMentors.length > 0 ? allMentors : undefined)
      mentors = matchingMentors
      
      if (matchingMentors.length > 0) {
        response = `Perfect! Based on what you shared, here are ${matchingMentors.length} mentors who would be a great fit:\n\n`
        matchingMentors.forEach((mentor, index) => {
          response += `${index + 1}. **${mentor.name}** - ${mentor.title} at ${mentor.company}\n   ${mentor.bio}\n\n`
        })
        response += 'Would you like to book a session with any of these mentors?'
        shouldShowMentors = true
      } else {
        response = 'Thank you for sharing! Let me show you some of our top mentors who can help you achieve your goals.'
        shouldShowCTAs = true
      }
      
      state.step = 'suggesting_mentors'
    } else if (state.step === 'suggesting_mentors') {
      // Check user needs at any time during conversation
      if (needsAdvisory) {
        response = 'Perfect! As a founder or senior leader, you need strategic advice from someone who\'s been there. 🎯\n\nOur **Founder & Leadership Advisory** service is designed for you. It\'s a 60-minute premium session (₹3,499+) where you\'ll get:\n\n✔ Strategic, experience-led advice\n✔ Perspective on people, growth & decisions\n✔ Real conversation (no consulting decks)\n✔ Confidential & judgement-free space\n\nThis is perfect for complex decisions and having a safe sounding board. Would you like to book an advisory call?'
        shouldShowAdvisoryCard = true
      } else if (needsTransition) {
        response = 'Great! Planning a career transition is a big decision. You want to make sure you do it right! 🎯\n\nOur **Role/Career Transition** service is perfect for you. It\'s a 45-60 minute session (₹999-₹1,999) where you\'ll get:\n\n✔ Guidance from someone who\'s done it\n✔ What skills actually matter\n✔ What to avoid (mistakes others made)\n✔ 30-60 day action roadmap\n\nThis will help you avoid costly wrong moves. Would you like to talk to a mentor who\'s been there?'
        shouldShowTransitionCard = true
      } else if (needsClarity) {
        response = 'I understand you\'re feeling stuck or confused about your career path. That\'s completely normal! 🎯\n\nOur **Career Clarity Call** is perfect for you. It\'s a 30-minute session at ₹599 where you\'ll get:\n\n✔ Clear answers to your questions\n✔ Direction on what to do next\n✔ Honest advice from a senior professional\n✔ No fluff, no generic advice\n\nThis is our highest-converting service and perfect for getting unstuck. Would you like to book a clarity call?'
        shouldShowClarityCard = true
      } else if (lowerMessage.includes('restart') || lowerMessage.includes('start over') || lowerMessage.includes('new')) {
        response = 'Sure! Let\'s start fresh. Tell me about your career goals and skills, and I\'ll find the perfect mentor for you!'
        state = { step: 'collecting_info' }
      } else if (lowerMessage.includes('book') || lowerMessage.includes('session') || lowerMessage.includes('mentor')) {
        response = 'Great choice! You can click on "Book Session" below any mentor card to schedule a call. Would you like to know more about any specific mentor?'
        // Re-show mentors if they were shown before
        if (state.goals && state.skills) {
          const allMentors = await fetchMentorsFromDB()
          const matchingMentors = findMatchingMentors(state.goals, state.skills, allMentors.length > 0 ? allMentors : undefined)
          mentors = matchingMentors
          shouldShowMentors = true
        }
      } else {
        response = 'I\'m here to help! You can book a session with any of the suggested mentors, or if you\'d like to start over, just say "restart".'
        if (state.goals && state.skills) {
          const allMentors = await fetchMentorsFromDB()
          const matchingMentors = findMatchingMentors(state.goals, state.skills, allMentors.length > 0 ? allMentors : undefined)
          mentors = matchingMentors
          shouldShowMentors = true
        }
      }
    } else {
      // Fallback response
      response = 'I understand you\'re looking for career guidance. Tell me about your career goals and skills, and I\'ll find the perfect mentor for you!'
      state = { step: 'collecting_info' }
    }

    return NextResponse.json({
      response,
      shouldShowCTAs,
      shouldShowMentors,
      shouldShowClarityCard,
      shouldShowTransitionCard,
      shouldShowAdvisoryCard,
      mentors,
      conversationState: state,
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      {
        response: 'Sorry, I encountered an error processing your message. Please try again.',
        shouldShowCTAs: false,
        shouldShowMentors: false,
        shouldShowClarityCard: false,
        shouldShowTransitionCard: false,
        shouldShowAdvisoryCard: false,
        mentors: [],
        conversationState: { step: 'greeting' },
      },
      { status: 500 }
    )
  }
}

