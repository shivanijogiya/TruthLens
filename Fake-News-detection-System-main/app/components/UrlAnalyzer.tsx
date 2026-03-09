'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, Loader2, Globe, ExternalLink, Download } from 'lucide-react'
import toast from 'react-hot-toast'
import ResultCard from './ResultCard'

export default function UrlAnalyzer() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [scrapedData, setScrapedData] = useState<any>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<any>(null)

  const scrapeUrl = async () => {
    if (!url.trim()) {
      toast.error('Please enter a valid URL')
      return
    }

    // Basic URL validation
    try {
      new URL(url)
    } catch {
      toast.error('Please enter a valid URL')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('https://57a29d7abda2.ngrok-free.app/scrape-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      })
      
      const data = await response.json()
      
      if (data.success) {
        setScrapedData(data)
        toast.success('URL scraped successfully!')
      } else {
        toast.error('Failed to scrape URL content')
      }
      
    } catch (error) {
      toast.error('Failed to scrape URL')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const analyzeContent = async () => {
    if (!scrapedData) {
      toast.error('No content to analyze')
      return
    }

    setAnalyzing(true)
    try {
      const response = await fetch('https://6d06b1cd2aba.ngrok-free.app/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title: scrapedData.heading,
          body: scrapedData.body 
        })
      })
      
      const result = await response.json()
      setAnalysisResult(result)
      toast.success('Content analysis complete!')
      
    } catch (error) {
      toast.error('Failed to analyze content')
      console.error(error)
    } finally {
      setAnalyzing(false)
    }
  }

  const clearAll = () => {
    setUrl('')
    setScrapedData(null)
    setAnalysisResult(null)
  }

  const sampleUrls = [
    'https://timesofindia.indiatimes.com/india/nepal-unrest-indian-among-51-confirmed-dead-in-riots-by-police/articleshow/123861900.cms',
    'https://www.bbc.com/news',
    'https://www.reuters.com',
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-4">URL Content Analysis</h2>
        <p className="text-gray-600">Scrape content from news URLs and analyze for authenticity</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Globe className="w-4 h-4" />
                News Article URL
              </label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && scrapeUrl()}
                    placeholder="https://example.com/news-article"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <motion.button
                  onClick={scrapeUrl}
                  disabled={loading}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 transition-all flex items-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                  {loading ? 'Scraping...' : 'Scrape URL'}
                </motion.button>
              </div>
            </div>

            <motion.button
              onClick={clearAll}
              className="w-full py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Clear All
            </motion.button>
          </div>

          {/* Sample URLs */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Try Sample URLs
            </h3>
            <div className="space-y-2">
              {sampleUrls.map((sampleUrl, index) => (
                <button
                  key={index}
                  onClick={() => setUrl(sampleUrl)}
                  className="w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm text-blue-600 hover:text-blue-700"
                >
                  {sampleUrl}
                </button>
              ))}
            </div>
          </div>

          {/* Scraped Content Preview */}
          {scrapedData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-50 rounded-xl p-4 space-y-3"
            >
              <h3 className="font-medium text-gray-800 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Scraped Content
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-medium text-gray-600">Success:</span>
                  <p className="text-sm text-gray-800">{scrapedData.success ? 'Yes' : 'No'}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-600">Hostname:</span>
                  <p className="text-sm text-gray-800">{scrapedData.hostname}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-600">Heading:</span>
                  <p className="text-sm text-gray-800 line-clamp-2">{scrapedData.heading}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-600">Body:</span>
                  <p className="text-sm text-gray-800 line-clamp-4">{scrapedData.body}</p>
                </div>
                <motion.button
                  onClick={analyzeContent}
                  disabled={analyzing}
                  className="w-full py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  {analyzing ? 'Analyzing...' : 'Analyze Content'}
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {analysisResult ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ResultCard result={analysisResult} />
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-64 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <div className="text-center">
                <Globe className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Analysis results will appear here</p>
                <p className="text-xs text-gray-400 mt-2">Scrape a URL and analyze content to get started</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}