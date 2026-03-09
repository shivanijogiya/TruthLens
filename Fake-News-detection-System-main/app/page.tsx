'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Search, Link, Image } from 'lucide-react'
import ImageAnalyzer from './components/ImageAnalyzer'
import ManualAnalyzer from './components/ManualAnalyzer'
import UrlAnalyzer from './components/UrlAnalyzer'

export default function Home() {
  const [activeTab, setActiveTab] = useState('image')

  const tabs = [
    { id: 'image', label: 'Image Analysis', icon: Image, description: 'Find image sources' },
    { id: 'manual', label: 'Manual Input', icon: Search, description: 'Enter custom news' },
    { id: 'url', label: 'URL Analysis', icon: Link, description: 'Analyze from URL' },
  ]

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="mr-4"
            >
              <Shield className="w-16 h-16 text-white" />
            </motion.div>
            <h1 className="text-6xl font-bold text-white">
              Truth<span className="text-yellow-300">Lens</span>
            </h1>
          </div>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Cutting-edge AI technology to detect fake news with unprecedented accuracy. 
            Protect yourself from misinformation with our advanced analysis engine.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-effect rounded-2xl p-2 mb-8"
        >
          <div className="grid grid-cols-3 gap-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative p-4 rounded-xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-800 shadow-lg'
                    : 'text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <tab.icon className="w-6 h-6 mx-auto mb-2" />
                <div className="font-semibold text-sm">{tab.label}</div>
                <div className="text-xs opacity-70">{tab.description}</div>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="news-card rounded-2xl p-8"
        >
          {activeTab === 'image' && <ImageAnalyzer />}
          {activeTab === 'manual' && <ManualAnalyzer />}
          {activeTab === 'url' && <UrlAnalyzer />}
        </motion.div>
      </div>
    </div>
  )
}