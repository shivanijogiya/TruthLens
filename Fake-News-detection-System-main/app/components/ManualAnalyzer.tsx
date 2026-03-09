'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Loader2, Zap, Type, AlignLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import ResultCard from './ResultCard'

export default function ManualAnalyzer() {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const analyzeNews = async () => {
    if (!title.trim() || !body.trim()) {
      toast.error('Please fill in both title and body')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('https://6d06b1cd2aba.ngrok-free.app/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body })
      })
      
      const data = await response.json()
      setResult(data)
      toast.success('Analysis complete!')
    } catch (error) {
      toast.error('Analysis failed')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const clearForm = () => {
    setTitle('')
    setBody('')
    setResult(null)
  }

  const sampleNews = [
    {
      title: "\"India Committed To Nepal's Progress\": PM Modi Congratulates New Nepal PM Sushila Karki",
      body: "Prime Minister Narendra Modi has congratulated Sushila Karki on assuming charge as the interim prime minister of Nepal following Gen-Z protests that toppled the earlier KP Sharma Oli government last week. \"I extend my best wishes to Right Hon. Mrs. Sushila Karki on assuming office as the Prime Minister of the Interim Government of Nepal. India remains firmly committed to the peace, progress, and prosperity of the people of Nepal,\" he said in an online post."
    },
    {
      title: "Nepal unrest: Indian among 51 confirmed dead in riots",
      body: "KATHMANDU: Nepal police on Friday said 51 people, including an Indian national and three of their personnel, have been \"confirmed dead\" in the anti-govt protests that roiled the Himalayan kingdom in recent days. Nepal police co-spokesperson Ramesh Thapa said Friday \"the deceased included 21 protesters, nine prisoners who tried to flee from jails, three policemen and 18 others\". He, however, didn't elaborate on the deaths. The deceased Indian national was identified as Rajesh Gola, 51, who came to Nepal with her husband Ramveer Gola, a transporter from Ghaziabad, on Sept 7. She was staying at a high-end hotel in Kathmandu when it was torched by protesters on Sept 9 night. Trapped inside the room on the 4th floor, she tried to climb down from a window using bed sheets tied together, but slipped and fell on the ground. \"A total of 36 bodies were kept at Tribhuvan University Teaching Hospital, Maharajgunj, where post-mortem examinations began on Friday. Nearly 1,500 people were injured during the protests, and 1,000 of them reached home after receiving treatment,\" said Thapa. Police said 17 bodies were found from different parts of the country on Thursday and Friday."
    }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-4">Manual News Analysis</h2>
        <p className="text-gray-600">Enter your own news article for detailed authenticity analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Type className="w-4 h-4" />
                News Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter the news article title..."
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <AlignLeft className="w-4 h-4" />
                News Body
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Enter the main content of the news article..."
                rows={8}
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              onClick={analyzeNews}
              disabled={loading}
              className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
              {loading ? 'Analyzing...' : 'Analyze News'}
            </motion.button>
            
            <motion.button
              onClick={clearForm}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Clear
            </motion.button>
          </div>

          {/* Sample News */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Try Sample News
            </h3>
            <div className="space-y-2">
              {sampleNews.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setTitle(sample.title)
                    setBody(sample.body)
                  }}
                  className="w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-sm text-gray-800 mb-1">{sample.title}</div>
                  <div className="text-xs text-gray-600 line-clamp-2">{sample.body}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ResultCard result={result} />
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-64 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <div className="text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Analysis results will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}