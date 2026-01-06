export interface Mentor {
  id: string
  name: string
  title: string
  company: string
  expertise: string[]
  experience: string
  rating: number
  sessions: number
  image?: string
  bio: string
  specialties: string[]
}

export const mentors: Mentor[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    title: 'Senior Product Manager',
    company: 'Google India',
    expertise: ['Product Management', 'Career Transition', 'Tech Leadership'],
    experience: '12+ years',
    rating: 4.9,
    sessions: 150,
    bio: 'Helped 200+ professionals transition into product management and tech leadership roles.',
    specialties: ['Product Management', 'Career Transition', 'Leadership'],
  },
  {
    id: '2',
    name: 'Priya Sharma',
    title: 'VP of Engineering',
    company: 'Microsoft',
    expertise: ['Software Engineering', 'Team Leadership', 'Career Growth'],
    experience: '15+ years',
    rating: 4.8,
    sessions: 200,
    bio: 'Expert in engineering leadership and helping engineers grow into senior roles.',
    specialties: ['Engineering Leadership', 'Career Growth', 'Technical Skills'],
  },
  {
    id: '3',
    name: 'Amit Patel',
    title: 'Founder & CEO',
    company: 'TechStartup Inc.',
    expertise: ['Entrepreneurship', 'Startup Strategy', 'Business Development'],
    experience: '10+ years',
    rating: 4.9,
    sessions: 120,
    bio: 'Serial entrepreneur with 3 successful exits. Helps founders navigate early-stage challenges.',
    specialties: ['Entrepreneurship', 'Startup Strategy', 'Fundraising'],
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    title: 'Director of Marketing',
    company: 'Amazon',
    expertise: ['Digital Marketing', 'Brand Strategy', 'Growth Marketing'],
    experience: '11+ years',
    rating: 4.7,
    sessions: 180,
    bio: 'Led marketing for multiple product launches. Specializes in growth and brand building.',
    specialties: ['Marketing Strategy', 'Digital Marketing', 'Brand Building'],
  },
  {
    id: '5',
    name: 'Vikram Singh',
    title: 'Chief Technology Officer',
    company: 'Flipkart',
    expertise: ['Technology Strategy', 'System Architecture', 'Engineering Management'],
    experience: '18+ years',
    rating: 4.9,
    sessions: 250,
    bio: 'CTO with expertise in scaling engineering teams and building robust tech systems.',
    specialties: ['Technology Strategy', 'Engineering Management', 'System Design'],
  },
  {
    id: '6',
    name: 'Anjali Mehta',
    title: 'Head of People Operations',
    company: 'Zomato',
    expertise: ['HR Strategy', 'Talent Development', 'Organizational Culture'],
    experience: '13+ years',
    rating: 4.8,
    sessions: 160,
    bio: 'HR leader specializing in talent development and building high-performing teams.',
    specialties: ['HR Strategy', 'Talent Development', 'People Management'],
  },
  {
    id: '7',
    name: 'Rohit Agarwal',
    title: 'Data Science Director',
    company: 'Uber',
    expertise: ['Data Science', 'Machine Learning', 'Analytics'],
    experience: '14+ years',
    rating: 4.8,
    sessions: 140,
    bio: 'Data science leader helping professionals transition into AI/ML roles.',
    specialties: ['Data Science', 'Machine Learning', 'Analytics'],
  },
  {
    id: '8',
    name: 'Kavita Nair',
    title: 'VP of Sales',
    company: 'Salesforce',
    expertise: ['Sales Strategy', 'Business Development', 'Revenue Growth'],
    experience: '16+ years',
    rating: 4.7,
    sessions: 170,
    bio: 'Sales leader with track record of building high-performing sales teams.',
    specialties: ['Sales Strategy', 'Business Development', 'Revenue Growth'],
  },
]

export function findMatchingMentors(
  goals: string, 
  skills: string, 
  mentorList?: Mentor[]
): Mentor[] {
  // Use provided mentor list or fallback to default
  const mentorsToSearch = mentorList || mentors
  
  const goalLower = goals.toLowerCase()
  const skillsLower = skills.toLowerCase()
  const combinedText = `${goalLower} ${skillsLower}`

  // Score mentors based on relevance
  const scoredMentors = mentorsToSearch.map((mentor) => {
    let score = 0

    // Check expertise match
    mentor.expertise.forEach((exp) => {
      if (combinedText.includes(exp.toLowerCase())) {
        score += 3
      }
    })

    // Check specialties match
    mentor.specialties.forEach((spec) => {
      if (combinedText.includes(spec.toLowerCase())) {
        score += 2
      }
    })

    // Check for specific keywords
    const keywords = [
      'product',
      'engineering',
      'founder',
      'startup',
      'marketing',
      'technology',
      'hr',
      'people',
      'data',
      'sales',
      'leadership',
      'management',
      'career',
      'transition',
    ]

    keywords.forEach((keyword) => {
      if (combinedText.includes(keyword)) {
        mentor.specialties.forEach((spec) => {
          if (spec.toLowerCase().includes(keyword)) {
            score += 1
          }
        })
      }
    })

    // Add rating and sessions as tie-breakers
    score += mentor.rating * 0.1
    score += mentor.sessions * 0.01

    return { mentor, score }
  })

  // Sort by score and return top 3
  return scoredMentors
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.mentor)
}

