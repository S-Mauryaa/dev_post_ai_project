import { NextResponse } from 'next/server'
import axios from 'axios'

export async function POST(request) {
  try {
    const { hashtagCount = 5 } = await request.json()

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'OPENAI_API_KEY not set' }, { status: 500 })
    }

    // Random tech tweet topics
    const topics = [
      "web development best practices",
      "JavaScript tips and tricks",
      "React performance optimization",
      "TypeScript benefits",
      "debugging techniques",
      "coding productivity hacks",
      "developer mindset",
      "learning programming efficiently",
      "career growth in tech",
      "open source contributions",
      "clean code principles",
      "API design patterns",
      "database optimization",
      "Git workflows",
      "testing strategies",
      "DevOps fundamentals",
      "cloud computing basics",
      "security best practices",
      "code review tips",
      "tech interview preparation",
      "side project ideas",
      "developer tools recommendations",
      "CSS tricks and layouts",
      "Node.js development",
      "full-stack development journey"
    ]

    // Pick a random topic
    const randomTopic = topics[Math.floor(Math.random() * topics.length)]

    const prompt = `Generate a high-engagement tech tweet about ${randomTopic}.

Requirements:
- 200-280 characters maximum
- Make it valuable, insightful, or thought-provoking
- Include exactly ${hashtagCount} relevant hashtags at the end
- Use 1-2 emojis maximum
- Make it shareable and relatable to developers
- Can be a tip, insight, question, or interesting observation
- Should feel authentic and conversational

Create something that developers would want to retweet!`

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o-mini',
        messages: [{ 
          role: 'user', 
          content: prompt
        }],
        temperature: 0.9, // High temperature for variety
        max_tokens: 400
      },
      {
        headers: { Authorization: `Bearer ${apiKey}` }
      }
    )

    const bonus = response.data.choices[0].message.content

    return NextResponse.json({ bonus })
  } catch (err) {
    console.error(err.response?.data || err.message)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
