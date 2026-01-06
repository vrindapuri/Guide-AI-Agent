// Database connection and query utilities for UPMENTOR-X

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

/**
 * Fetch mentors from UPMENTOR-X database
 * Supports multiple connection methods:
 * 1. REST API endpoint
 * 2. Direct database connection (MongoDB, PostgreSQL, MySQL)
 */
export async function fetchMentorsFromDB(): Promise<Mentor[]> {
  try {
    // Method 1: If you have a REST API endpoint
    const apiUrl = process.env.UPMENTORX_API_URL || process.env.NEXT_PUBLIC_UPMENTORX_API_URL
    
    if (apiUrl) {
      try {
        const response = await fetch(`${apiUrl}/api/mentors`, {
          headers: {
            'Authorization': `Bearer ${process.env.UPMENTORX_API_KEY || ''}`,
            'Content-Type': 'application/json',
          },
          cache: 'no-store', // Ensure fresh data
        })
        
        if (response.ok) {
          const data = await response.json()
          // Handle both { mentors: [...] } and direct array responses
          const mentors = data.mentors || data.data || data
          return normalizeMentors(mentors)
        }
      } catch (fetchError) {
        console.error('API fetch error:', fetchError)
        // Continue to try other methods
      }
    }

    // Method 2: Direct MongoDB connection
    if (process.env.MONGODB_URI) {
      return await fetchFromMongoDB()
    }

    // Method 3: Direct PostgreSQL connection
    if (process.env.POSTGRES_URL || process.env.DATABASE_URL) {
      return await fetchFromPostgreSQL()
    }

    // Method 4: Direct MySQL connection
    if (process.env.MYSQL_HOST) {
      return await fetchFromMySQL()
    }

    // Fallback: Return empty array if no database configured
    console.warn('No database connection configured. Using fallback data.')
    return []
  } catch (error) {
    console.error('Error fetching mentors from database:', error)
    return []
  }
}

/**
 * Normalize mentor data from various sources to consistent format
 */
function normalizeMentors(data: any): Mentor[] {
  if (Array.isArray(data)) {
    return data.map((mentor: any) => ({
      id: mentor.id || mentor._id || mentor.mentor_id || String(Math.random()),
      name: mentor.name || mentor.full_name || mentor.mentor_name || '',
      title: mentor.title || mentor.job_title || mentor.position || '',
      company: mentor.company || mentor.company_name || mentor.organization || '',
      expertise: Array.isArray(mentor.expertise) 
        ? mentor.expertise 
        : mentor.expertise?.split(',').map((e: string) => e.trim()) || [],
      experience: mentor.experience || mentor.years_experience || mentor.experience_years || '',
      rating: parseFloat(mentor.rating || mentor.avg_rating || mentor.rating_score || '0'),
      sessions: parseInt(mentor.sessions || mentor.total_sessions || mentor.session_count || '0'),
      image: mentor.image || mentor.profile_image || mentor.avatar || undefined,
      bio: mentor.bio || mentor.biography || mentor.description || mentor.about || '',
      specialties: Array.isArray(mentor.specialties)
        ? mentor.specialties
        : mentor.specialties?.split(',').map((s: string) => s.trim()) || [],
    }))
  }
  return []
}

/**
 * Fetch mentors from MongoDB
 */
async function fetchFromMongoDB(): Promise<Mentor[]> {
  try {
    // Dynamic import using eval to prevent webpack static analysis
    // eslint-disable-next-line no-eval
    const mongodb = await eval('import("mongodb")')
    const MongoClient = mongodb.MongoClient
    
    const uri = process.env.MONGODB_URI!
    const client = new MongoClient(uri)
    
    await client.connect()
    const db = client.db(process.env.MONGODB_DB_NAME || 'upmentorx')
    const collection = db.collection(process.env.MONGODB_MENTORS_COLLECTION || 'mentors')
    
    const mentors = await collection.find({}).toArray()
    await client.close()
    
    return normalizeMentors(mentors)
  } catch (error: any) {
    if (error?.code === 'MODULE_NOT_FOUND' || error?.message?.includes('Cannot find module')) {
      console.warn('MongoDB package not installed. Install it with: npm install mongodb')
    } else {
      console.error('MongoDB fetch error:', error)
    }
    return []
  }
}

/**
 * Fetch mentors from PostgreSQL
 */
async function fetchFromPostgreSQL(): Promise<Mentor[]> {
  try {
    // Dynamic import using eval to prevent webpack static analysis
    // eslint-disable-next-line no-eval
    const pg = await eval('import("pg")')
    const Pool = pg.Pool
    
    const pool = new Pool({
      connectionString: process.env.POSTGRES_URL || process.env.DATABASE_URL,
    })
    
    const query = `
      SELECT 
        id, name, title, company, 
        expertise, experience, rating, 
        sessions, image, bio, specialties
      FROM mentors
      WHERE active = true
      ORDER BY rating DESC, sessions DESC
    `
    
    const result = await pool.query(query)
    await pool.end()
    
    return normalizeMentors(result.rows)
  } catch (error: any) {
    if (error?.code === 'MODULE_NOT_FOUND' || error?.message?.includes('Cannot find module')) {
      console.warn('PostgreSQL package not installed. Install it with: npm install pg')
    } else {
      console.error('PostgreSQL fetch error:', error)
    }
    return []
  }
}

/**
 * Fetch mentors from MySQL
 */
async function fetchFromMySQL(): Promise<Mentor[]> {
  try {
    // Dynamic import using eval to prevent webpack static analysis
    // eslint-disable-next-line no-eval
    const mysql = await eval('import("mysql2/promise")')
    
    const connection = await mysql.createConnection({
      host: process.env.MYSQL_HOST,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
    })
    
    const [rows] = await connection.execute(
      `SELECT * FROM mentors WHERE active = 1 ORDER BY rating DESC, sessions DESC`
    )
    
    await connection.end()
    
    return normalizeMentors(rows)
  } catch (error: any) {
    if (error?.code === 'MODULE_NOT_FOUND' || error?.message?.includes('Cannot find module')) {
      console.warn('MySQL package not installed. Install it with: npm install mysql2')
    } else {
      console.error('MySQL fetch error:', error)
    }
    return []
  }
}

