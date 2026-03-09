'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, Image as ImageIcon, Loader2, Search, ExternalLink, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

interface ImageSource {
  url: string
  title: string
  description: string
  domain: string
}

export default function ImageAnalyzer() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [sources, setSources] = useState<ImageSource[]>([])

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedImage(file)
        const reader = new FileReader()
        reader.onload = (e) => {
          setImagePreview(e.target?.result as string)
        }
        reader.readAsDataURL(file)
        setSources([]) // Clear previous results
      } else {
        toast.error('Please select a valid image file')
      }
    }
  }

  const analyzeImage = async () => {
    if (!selectedImage) {
      toast.error('Please select an image first')
      return
    }

    setLoading(true)
    try {
      // TODO: Replace with your actual reverse image search API
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock data - replace with actual API response
      const mockSources: ImageSource[] = [
        {
          url: "https://www.bbc.com/news/sample-article",
          title: "Sample BBC News Article",
          description: "This is where the image was found on BBC News",
          domain: "bbc.com"
        },
        {
          url: "https://www.reuters.com/sample-article",
          title: "Sample Reuters Article", 
          description: "Another source where this image appears",
          domain: "reuters.com"
        },
        {
          url: "https://www.cnn.com/sample-article",
          title: "Sample CNN Article",
          description: "Third source of this image",
          domain: "cnn.com"
        }
      ]
      
      setSources(mockSources)
      toast.success('Image analysis complete!')
      
    } catch (error) {
      toast.error('Failed to analyze image')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const clearImage = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setSources([])
  }

  const analyzeSource = (source: ImageSource) => {
    // TODO: Implement logic to extract text from URL and analyze it
    toast.success(`Will analyze content from: ${source.domain}`)
    // You can implement the URL text extraction and analysis here
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-4">Image Source Analysis</h2>
        <p className="text-gray-600">Upload an image to find its sources and analyze related news content</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div className="space-y-4">
            {/* Image Upload */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <ImageIcon className="w-4 h-4" />
                Upload Image
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="w-full h-40 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-all"
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">Click to upload an image</p>
                      <p className="text-xs text-gray-400">PNG, JPG, GIF up to 10MB</p>
                    </>
                  )}
                </label>
              </div>
            </div>

            {selectedImage && (
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{selectedImage.name}</p>
                    <p className="text-xs text-gray-500">
                      {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={clearImage}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <motion.button
              onClick={analyzeImage}
              disabled={loading || !selectedImage}
              className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              {loading ? 'Analyzing...' : 'Find Sources'}
            </motion.button>
            
            <motion.button
              onClick={clearImage}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Clear
            </motion.button>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-blue-800 mb-1">How it works</h4>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• Upload an image from news or social media</li>
                  <li>• We'll find where this image appears online</li>
                  <li>• Click on sources to analyze their content</li>
                  <li>• Get authenticity analysis of related news</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {sources.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Found Sources ({sources.length})
              </h3>
              
              {sources.map((source, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {source.domain}
                        </span>
                      </div>
                      <h4 className="font-medium text-gray-800 mb-1 line-clamp-2">
                        {source.title}
                      </h4>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {source.description}
                      </p>
                      <div className="flex gap-2">
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                        >
                          View Source
                        </a>
                        <button
                          onClick={() => analyzeSource(source)}
                          className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-full transition-colors"
                        >
                          Analyze Content
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-64 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Upload an image to find its sources</p>
                <p className="text-xs text-gray-400 mt-2">Sources will appear here after analysis</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
