'use client'
import React, { useState } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'

export default function Page() {
  const [text, setText] = useState('')
  const [courseName, setCourseName] = useState('')
  const [facultyName, setFacultyName] = useState('')
  const [hashtagCount, setHashtagCount] = useState(5)
  const [loading, setLoading] = useState(false)
  const [bonusLoading, setBonusLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [bonusTweet, setBonusTweet] = useState(null)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e && e.preventDefault()
    setError(null)
    if (!text.trim()) return setError('Enter what you studied.')
    if (!courseName.trim()) return setError('Enter your course name.')
    if (!facultyName.trim()) return setError('Enter your faculty/instructor name.')
    
    setLoading(true)
    setResult(null)
    try {
      const res = await axios.post('/api/generate', { 
        text,
        courseName,
        facultyName,
        hashtagCount
      })
      setResult(res.data)
    } catch (err) {
      setError(err.response?.data?.error || err.message)
    } finally {
      setLoading(false)
    }
  }

  // NEW: Bonus tweet doesn't need any input - generates random tweets
  async function handleBonusTweet(e) {
    e && e.preventDefault()
    setError(null)
    
    setBonusLoading(true)
    try {
      const res = await axios.post('/api/bonus', { 
        hashtagCount
      })
      setBonusTweet(res.data.bonus)
    } catch (err) {
      setError(err.response?.data?.error || err.message)
    } finally {
      setBonusLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-500/20 rounded-full"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)
            }}
            animate={{
              y: [null, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)],
              x: [null, Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)],
            }}
            transition={{
              duration: Math.random() * 10 + 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6, ease: "easeOut" }} 
        className="w-full max-w-5xl relative z-10"
      >
        {/* Header Card */}
        <motion.div 
          className="glass-card rounded-3xl p-6 md:p-8 mb-6"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <motion.h1 
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                ✨ AI Post Generator
              </motion.h1>
              <motion.p 
                className="text-sm md:text-base mt-2 text-gray-400"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Transform your learning into engaging social media content
              </motion.p>
            </div>
            <motion.div 
              className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <span className="text-sm font-semibold text-purple-300">🚀 AI Powered</span>
            </motion.div>
          </div>

          {/* Input Section */}
          <form onSubmit={handleSubmit} className="mt-8">
            {/* Course and Faculty Row */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4"
            >
              {/* Course Name */}
              <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Course Name 📚
                </label>
                <input 
                  type="text"
                  value={courseName} 
                  onChange={e => setCourseName(e.target.value)} 
                  placeholder="Ex: 100xDevs Cohort 2"
                  className="w-full p-3 md:p-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 text-sm md:text-base focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-xl"
                />
              </motion.div>

              {/* Faculty Name */}
              <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Instructor/Faculty Name 👨‍🏫
                </label>
                <input 
                  type="text"
                  value={facultyName} 
                  onChange={e => setFacultyName(e.target.value)} 
                  placeholder="Ex: Harkirat Singh"
                  className="w-full p-3 md:p-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 text-sm md:text-base focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-xl"
                />
              </motion.div>
            </motion.div>

            {/* Hashtag Count Selector */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Number of Hashtags 🏷️
              </label>
              <select
                value={hashtagCount}
                onChange={e => setHashtagCount(Number(e.target.value))}
                className="w-full p-3 md:p-4 rounded-xl bg-black/40 border border-white/10 text-white text-sm md:text-base focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-xl cursor-pointer"
              >
                <option value={3}>3 Hashtags</option>
                <option value={5}>5 Hashtags (Recommended)</option>
                <option value={7}>7 Hashtags</option>
                <option value={10}>10 Hashtags</option>
              </select>
            </motion.div>

            {/* Learning Content */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.01 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-3">
                What did you learn today? 💡
              </label>
              <textarea 
                value={text} 
                onChange={e => setText(e.target.value)} 
                placeholder="Ex: TypeScript generics, React hooks, Node.js streams, MongoDB aggregation..."
                className="w-full p-4 md:p-5 rounded-2xl bg-black/40 border border-white/10 text-white placeholder-gray-500 text-sm md:text-base focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 backdrop-blur-xl min-h-[120px] resize-none"
                rows={4}
              />
            </motion.div>

            {/* Button Row */}
            <motion.div 
              className="flex items-center gap-3 mt-6 flex-wrap"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {/* Generate Posts Button */}
              <motion.button 
                type="submit" 
                className="generate-btn px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold text-white text-sm md:text-base shadow-lg shadow-purple-500/30"
                disabled={loading}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    Generating Magic...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <span>✨</span> Generate Posts
                  </span>
                )}
              </motion.button>

              {/* Bonus Tweet Button - NO INPUT NEEDED */}
              <motion.button 
                type="button"
                onClick={handleBonusTweet}
                className="bonus-btn px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold text-white text-sm md:text-base shadow-lg shadow-pink-500/30"
                disabled={bonusLoading}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(236, 72, 153, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                {bonusLoading ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    Creating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <span>💡</span> Random Tech Tweet
                  </span>
                )}
              </motion.button>
              
              {/* Clear Button */}
              <motion.button 
                type="button" 
                onClick={() => { 
                  setText(''); 
                  setCourseName(''); 
                  setFacultyName(''); 
                  setResult(null); 
                  setBonusTweet(null);
                  setError(null); 
                }} 
                className="px-4 md:px-6 py-3 md:py-4 rounded-xl border border-white/10 text-sm md:text-base text-gray-300 hover:bg-white/5 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🗑️ Clear
              </motion.button>
            </motion.div>
          </form>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
            >
              ⚠️ {error}
            </motion.div>
          )}
        </motion.div>

        {/* Bonus Tweet Card (Separate) */}
        <AnimatePresence>
          {bonusTweet && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="mb-6"
            >
              <motion.div
                className="glass-card-result rounded-3xl p-6 md:p-8 border-2 border-pink-500/50"
                whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(236, 72, 153, 0.4)" }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <motion.span 
                        className="text-3xl"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                      >
                        💡
                      </motion.span>
                      <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text">
                        Random Tech Tweet
                      </h3>
                    </div>
                    <p className="text-xs md:text-sm text-gray-400">Click again for a new one! 🔄</p>
                  </div>
                  <motion.button 
                    onClick={() => {
                      navigator.clipboard.writeText(bonusTweet)
                      alert('✓ Copied to clipboard!')
                    }}
                    className="copy-btn px-3 py-2 rounded-lg text-xs md:text-sm font-medium"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    📋 Copy
                  </motion.button>
                </div>
                <div className="content-box mt-4 p-4 rounded-xl bg-gradient-to-br from-pink-500/10 to-purple-500/10 text-sm md:text-base text-gray-200 whitespace-pre-wrap">
                  {bonusTweet}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div 
              className="grid gap-4 md:gap-6 grid-cols-1 lg:grid-cols-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* LinkedIn Card */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                className="result-card glass-card-result rounded-3xl p-6 md:p-8 hover:border-blue-500/50"
                whileHover={{ y: -8, scale: 1.02, boxShadow: "0 25px 50px rgba(59, 130, 246, 0.3)" }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <motion.span 
                        className="text-2xl"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        💼
                      </motion.span>
                      <h3 className="text-xl md:text-2xl font-bold text-white">LinkedIn</h3>
                    </div>
                    <p className="text-xs md:text-sm text-gray-400">Professional story-style post</p>
                  </div>
                  <motion.button 
                    onClick={() => {
                      navigator.clipboard.writeText(result.linkedin)
                      alert('✓ Copied to clipboard!')
                    }}
                    className="copy-btn px-3 py-2 rounded-lg text-xs md:text-sm font-medium"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    📋 Copy
                  </motion.button>
                </div>
                <div className="content-box mt-4 p-4 rounded-xl bg-black/40 text-sm md:text-base text-gray-200 whitespace-pre-wrap max-h-[400px] overflow-y-auto custom-scrollbar">
                  {result.linkedin}
                </div>
              </motion.div>

              {/* Twitter/X Card */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9, rotate: 5 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={{ delay: 0.35, type: "spring", stiffness: 100 }}
                className="result-card glass-card-result rounded-3xl p-6 md:p-8 hover:border-cyan-500/50"
                whileHover={{ y: -8, scale: 1.02, boxShadow: "0 25px 50px rgba(6, 182, 212, 0.3)" }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <motion.span 
                        className="text-2xl"
                        animate={{ rotate: [0, -20, 20, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        🐦
                      </motion.span>
                      <h3 className="text-xl md:text-2xl font-bold text-white">Twitter / X</h3>
                    </div>
                    <p className="text-xs md:text-sm text-gray-400">Short & engaging (≤280 chars)</p>
                  </div>
                  <motion.button 
                    onClick={() => {
                      navigator.clipboard.writeText(result.xpost)
                      alert('✓ Copied to clipboard!')
                    }}
                    className="copy-btn px-3 py-2 rounded-lg text-xs md:text-sm font-medium"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    📋 Copy
                  </motion.button>
                </div>
                <div className="content-box mt-4 p-4 rounded-xl bg-black/40 text-sm md:text-base text-gray-200 whitespace-pre-wrap max-h-[400px] overflow-y-auto custom-scrollbar">
                  {result.xpost}
                </div>
              </motion.div>

              {/* Bonus Card from Main Generate */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="result-card glass-card-result rounded-3xl p-6 md:p-8 lg:col-span-2 hover:border-pink-500/50"
                whileHover={{ y: -8, scale: 1.01, boxShadow: "0 25px 50px rgba(236, 72, 153, 0.3)" }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <motion.span 
                        className="text-2xl"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        💡
                      </motion.span>
                      <h3 className="text-xl md:text-2xl font-bold text-white">Bonus Idea</h3>
                    </div>
                    <p className="text-xs md:text-sm text-gray-400">Extra engagement boost 🚀</p>
                  </div>
                  <motion.button 
                    onClick={() => {
                      navigator.clipboard.writeText(result.bonus)
                      alert('✓ Copied to clipboard!')
                    }}
                    className="copy-btn px-3 py-2 rounded-lg text-xs md:text-sm font-medium"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    📋 Copy
                  </motion.button>
                </div>
                <div className="content-box mt-4 p-4 rounded-xl bg-black/40 text-sm md:text-base text-gray-200 whitespace-pre-wrap max-h-[400px] overflow-y-auto custom-scrollbar">
                  {result.bonus}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-8 text-xs md:text-sm text-gray-500"
        >
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Powered by OpenAI GPT-4 • Built for Content Creators 🚀
             As the OPEN API key isn't set you will not get any output. 
            To use this app clone the repo and set you own API key and then run it. 
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  )
}
