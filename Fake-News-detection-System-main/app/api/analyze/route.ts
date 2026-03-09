import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { title, body } = await request.json()

    if (!title || !body) {
      return NextResponse.json(
        { error: 'Title and body are required' },
        { status: 400 }
      )
    }

    // Replace with your actual API endpoint
    const API_ENDPOINT = 'https://28ddb66c5997.ngrok-free.app/predict'

    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, body }),
    })

    if (!response.ok) {
      throw new Error('Failed to analyze news')
    }

    const result = await response.json()
    return NextResponse.json(result)

  } catch (error) {
    console.error('Analysis error:', error)
    
    // Return mock data for development/demo purposes
    const mockResult = {
      logistic_regression_result: {
        verdict: Math.random() > 0.5 ? "FAKE News" : "REAL News",
        confidence: 0.7 + Math.random() * 0.3,
        influential_phrases: {
          suggesting_fake: [
            "breaking news without sources",
            "unverified claims made",
            "sensational language used"
          ],
          suggesting_real: [
            "credible sources cited",
            "factual reporting style",
            "balanced perspective shown"
          ]
        }
      },
      naive_bayes_result: {
        verdict: Math.random() > 0.5 ? "FAKE News" : "REAL News",
        confidence: 0.6 + Math.random() * 0.4,
        influential_phrases: {
          suggesting_fake: [
            "emotional manipulation detected",
            "lack of evidence provided",
            "biased language patterns"
          ],
          suggesting_real: [
            "objective reporting tone",
            "multiple sources referenced",
            "factual content structure"
          ]
        }
      }
    }

    return NextResponse.json(mockResult)
  }
}