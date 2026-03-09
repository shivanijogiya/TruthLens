'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Loader2, TrendingUp, Globe, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'
import ResultCard from './ResultCard'

interface NewsArticle {
  title: string
  description: string
  url: string
  publishedAt: string
  source: { name: string }
  urlToImage?: string
}

export default function NewsApiAnalyzer() {
  const [query, setQuery] = useState('')
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(false)
  const [analyzing, setAnalyzing] = useState<string | null>(null)
  const [results, setResults] = useState<any>({})

  const searchNews = async () => {
    if (!query.trim()) {
      toast.error('Please enter a search query')
      return
    }

    setLoading(true)
    try {
      // Note: News search functionality removed as it relied on the Next.js API route
      // You can integrate with a news API directly here if needed
      toast.error('News search functionality has been disabled. Please use Manual or URL analysis instead.')
    } catch (error) {
      toast.error('Failed to fetch news')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const analyzeArticle = async (article: NewsArticle) => {
    setAnalyzing(article.url)
    try {
      const response = await fetch('https://28ddb66c5997.ngrok-free.app/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: article.title,
          body: article.description || 'No description available'
        })
      })
      
      const result = await response.json()
      setResults(prev => ({ ...prev, [article.url]: result }))
      toast.success('Analysis complete!')
    } catch (error) {
      toast.error('Analysis failed')
      console.error(error)
    } finally {
      setAnalyzing(null)
    }
  }

  const popularQueries = ['COVID-19', 'Climate Change', 'Technology', 'Politics', 'Health']

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-4">News API Analysis</h2>
        <p className="text-gray-600">Search for trending news and analyze them for authenticity</p>
      </div>

      {/* Search Section */}
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && searchNews()}
              placeholder="Search for news topics..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <motion.button
            onClick={searchNews}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 disabled:opacity-50 transition-all flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
            Search
          </motion.button>
        </div>

        {/* Popular Queries */}
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-500 mr-2">Popular:</span>
          {popularQueries.map((q) => (
            <button
              key={q}
              onClick={() => setQuery(q)}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={article.url}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              {article.urlToImage && (
                <img 
                  src={article.urlToImage} 
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Globe className="w-4 h-4" />
                  <span>{article.source.name}</span>
                  <Calendar className="w-4 h-4 ml-2" />
                  <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.description}</p>
                
                <motion.button
                  onClick={() => analyzeArticle(article)}
                  disabled={analyzing === article.url}
                  className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {analyzing === article.url ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <TrendingUp className="w-4 h-4" />
                  )}
                  {analyzing === article.url ? 'Analyzing...' : 'Analyze'}
                </motion.button>

                {results[article.url] && (
                  <div className="mt-4">
                    <ResultCard result={results[article.url]} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}