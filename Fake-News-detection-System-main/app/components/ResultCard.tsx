'use client'

import { motion } from 'framer-motion'
import { Shield, AlertTriangle, CheckCircle, Brain, TrendingUp, Eye } from 'lucide-react'

interface ResultCardProps {
  result: {
    logistic_regression_result: {
      verdict: string
      confidence: number
      influential_phrases: {
        suggesting_fake: string[]
        suggesting_real: string[]
      }
    }
    naive_bayes_result: {
      verdict: string
      confidence: number
      influential_phrases: {
        suggesting_fake: string[]
        suggesting_real: string[]
      }
    }
  }
}

export default function ResultCard({ result }: ResultCardProps) {
  const { logistic_regression_result: lr, naive_bayes_result: nb } = result

  const getVerdictColor = (verdict: string) => {
    return verdict.includes('FAKE') ? 'fake' : 'real'
  }

  const getVerdictIcon = (verdict: string) => {
    return verdict.includes('FAKE') ? AlertTriangle : CheckCircle
  }

  const averageConfidence = (lr.confidence + nb.confidence) / 2

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Overall Result */}
      <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
          className="mb-4"
        >
          <Shield className="w-16 h-16 mx-auto text-primary-500" />
        </motion.div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Analysis Complete</h3>
        <div className="flex items-center justify-center gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">
              {(averageConfidence * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600">Average Confidence</div>
          </div>
        </div>
      </div>

      {/* Model Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Logistic Regression */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className={`p-4 rounded-xl border-2 ${
            getVerdictColor(lr.verdict) === 'fake' 
              ? 'border-fake-200 bg-fake-50' 
              : 'border-real-200 bg-real-50'
          }`}
        >
          <div className="flex items-center gap-3 mb-3">
            <Brain className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-gray-800">Logistic Regression</h4>
          </div>
          
          <div className="flex items-center gap-2 mb-2">
            {getVerdictIcon(lr.verdict) === AlertTriangle ? (
              <AlertTriangle className="w-5 h-5 text-fake-500" />
            ) : (
              <CheckCircle className="w-5 h-5 text-real-500" />
            )}
            <span className={`font-bold ${
              getVerdictColor(lr.verdict) === 'fake' ? 'text-fake-600' : 'text-real-600'
            }`}>
              {lr.verdict}
            </span>
          </div>
          
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span>Confidence</span>
              <span className="font-medium">{(lr.confidence * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${lr.confidence * 100}%` }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className={`h-2 rounded-full ${
                  getVerdictColor(lr.verdict) === 'fake' ? 'bg-fake-500' : 'bg-real-500'
                }`}
              />
            </div>
          </div>
        </motion.div>

        {/* Naive Bayes */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className={`p-4 rounded-xl border-2 ${
            getVerdictColor(nb.verdict) === 'fake' 
              ? 'border-fake-200 bg-fake-50' 
              : 'border-real-200 bg-real-50'
          }`}
        >
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold text-gray-800">Naive Bayes</h4>
          </div>
          
          <div className="flex items-center gap-2 mb-2">
            {getVerdictIcon(nb.verdict) === AlertTriangle ? (
              <AlertTriangle className="w-5 h-5 text-fake-500" />
            ) : (
              <CheckCircle className="w-5 h-5 text-real-500" />
            )}
            <span className={`font-bold ${
              getVerdictColor(nb.verdict) === 'fake' ? 'text-fake-600' : 'text-real-600'
            }`}>
              {nb.verdict}
            </span>
          </div>
          
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span>Confidence</span>
              <span className="font-medium">{(nb.confidence * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${nb.confidence * 100}%` }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className={`h-2 rounded-full ${
                  getVerdictColor(nb.verdict) === 'fake' ? 'bg-fake-500' : 'bg-real-500'
                }`}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Influential Phrases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-xl p-6 border border-gray-200"
      >
        <div className="flex items-center gap-2 mb-4">
          <Eye className="w-5 h-5 text-indigo-600" />
          <h4 className="font-semibold text-gray-800">Key Phrases Analysis</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Fake Indicators */}
          <div>
            <h5 className="font-medium text-fake-600 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Suggesting Fake ({lr.influential_phrases.suggesting_fake.length})
            </h5>
            <div className="space-y-2">
              {lr.influential_phrases.suggesting_fake.slice(0, 5).map((phrase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="px-3 py-2 bg-fake-50 border border-fake-200 rounded-lg text-sm text-fake-700"
                >
                  "{phrase}"
                </motion.div>
              ))}
            </div>
          </div>

          {/* Real Indicators */}
          <div>
            <h5 className="font-medium text-real-600 mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Suggesting Real ({lr.influential_phrases.suggesting_real.length})
            </h5>
            <div className="space-y-2">
              {lr.influential_phrases.suggesting_real.slice(0, 5).map((phrase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="px-3 py-2 bg-real-50 border border-real-200 rounded-lg text-sm text-real-700"
                >
                  "{phrase}"
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}