# Database Setup Guide for UPMENTOR-X

This guide explains how to connect the AI agent to your UPMENTOR-X database to fetch real mentors.

## Connection Methods

The system supports 4 different ways to connect to your database:

### Method 1: REST API (Recommended) ⭐

If UPMENTOR-X has a REST API endpoint, this is the easiest method.

1. Create a `.env.local` file in the project root
2. Add these variables:
```env
UPMENTORX_API_URL=https://api.upmentorx.com
UPMENTORX_API_KEY=your_api_key_here
```

3. The API should return mentors in this format:
```json
[
  {
    "id": "123",
    "name": "John Doe",
    "title": "Senior Engineer",
    "company": "Tech Corp",
    "expertise": ["Engineering", "Leadership"],
    "experience": "10+ years",
    "rating": 4.8,
    "sessions": 150,
    "bio": "Expert in...",
    "specialties": ["Engineering", "Leadership"]
  }
]
```

### Method 2: MongoDB

1. Install MongoDB driver:
```bash
npm install mongodb
```

2. Add to `.env.local`:
```env
MONGODB_URI=mongodb://username:password@host:port/database
MONGODB_DB_NAME=upmentorx
MONGODB_MENTORS_COLLECTION=mentors
```

### Method 3: PostgreSQL

1. Install PostgreSQL driver:
```bash
npm install pg
```

2. Add to `.env.local`:
```env
POSTGRES_URL=postgresql://username:password@host:port/database
```

Or if your hosting platform uses `DATABASE_URL`:
```env
DATABASE_URL=postgresql://username:password@host:port/database
```

### Method 4: MySQL

1. Install MySQL driver:
```bash
npm install mysql2
```

2. Add to `.env.local`:
```env
MYSQL_HOST=localhost
MYSQL_USER=your_username
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=upmentorx
```

## Database Schema

Your mentors table/collection should have these fields (or similar):

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique mentor ID |
| `name` | string | Mentor full name |
| `title` | string | Job title |
| `company` | string | Company name |
| `expertise` | array/string | Areas of expertise |
| `experience` | string | Years of experience |
| `rating` | number | Average rating (0-5) |
| `sessions` | number | Total sessions completed |
| `bio` | string | Mentor biography |
| `specialties` | array/string | Specialized areas |

## Testing the Connection

1. Start your dev server:
```bash
npm run dev
```

2. Test the API endpoint:
```bash
curl http://localhost:3000/api/mentors
```

3. Or test with matching:
```bash
curl -X POST http://localhost:3000/api/mentors \
  -H "Content-Type: application/json" \
  -d '{"goals": "product management", "skills": "engineering"}'
```

## Fallback Behavior

If no database is configured, the system will:
- Use the hardcoded mentor list from `lib/mentors.ts`
- Log a warning in the console
- Continue to work normally

## Need Help?

If your database structure is different, you can modify the `normalizeMentors()` function in `lib/db.ts` to map your fields to the expected format.

