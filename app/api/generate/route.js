import { NextResponse } from 'next/server'
import axios from 'axios'
import { linkedinPrompt, xPrompt, bonusPrompt } from '../../../lib/prompts'

export async function POST(request) {
  try {
    const { text, courseName, facultyName, hashtagCount = 5 } = await request.json()
    
    // Validation
    if (!text || !text.trim()) {
      return NextResponse.json({ error: 'Missing learning content' }, { status: 400 })
    }
    if (!courseName || !courseName.trim()) {
      return NextResponse.json({ error: 'Missing course name' }, { status: 400 })
    }
    if (!facultyName || !facultyName.trim()) {
      return NextResponse.json({ error: 'Missing faculty name' }, { status: 400 })
    }

    const prompts = [
      { key: 'linkedin', prompt: linkedinPrompt(text, courseName, facultyName, hashtagCount) },
      { key: 'xpost', prompt: xPrompt(text, courseName, facultyName, hashtagCount) },
      { key: 'bonus', prompt: bonusPrompt(text, courseName, facultyName, hashtagCount) }
    ]

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'OPENAI_API_KEY not set' }, { status: 500 })
    }

    const calls = prompts.map(p =>
      axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: p.prompt }],
          temperature: 0.7,
          max_tokens: 600
        },
        {
          headers: { Authorization: `Bearer ${apiKey}` }
        }
      ).then(r => ({ key: p.key, text: r.data.choices[0].message.content }))
    )

    const results = await Promise.all(calls)
    const payload = results.reduce((acc, r) => ({ ...acc, [r.key]: r.text }), {})

    return NextResponse.json(payload)
  } catch (err) {
    console.error(err.response?.data || err.message)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
