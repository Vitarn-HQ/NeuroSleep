import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Clock, Activity, Brain, Zap, TrendingUp, Heart, Sunrise } from 'lucide-react'

function App() {
  const [sleepStages, setSleepStages] = useState([
    { stage: 'Deep Sleep', duration: 2.5, percentage: 25, optimal: true },
    { stage: 'REM', duration: 2.0, percentage: 20, optimal: true },
    { stage: 'Light Sleep', duration: 4.0, percentage: 40, optimal: true },
    { stage: 'Awake', duration: 1.5, percentage: 15, optimal: false },
  ])
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [sleepScore, setSleepScore] = useState(85)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isMonitoring) {
        setSleepStages(prev => prev.map(stage => ({
          ...stage,
          duration: Math.max(0, stage.duration + (Math.random() - 0.5) * 0.2),
          percentage: Math.max(0, Math.min(100, stage.percentage + (Math.random() - 0.5) * 2))
        })))
        setSleepScore(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 3)))
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [isMonitoring])

  const getStageColor = (stage) => {
    switch(stage) {
      case 'Deep Sleep': return 'from-indigo-500 to-purple-500'
      case 'REM': return 'from-blue-500 to-cyan-500'
      case 'Light Sleep': return 'from-teal-500 to-green-500'
      case 'Awake': return 'from-yellow-500 to-orange-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const totalDuration = sleepStages.reduce((acc, s) => acc + s.duration, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
          >
            NeuroSleep
          </motion.h1>
          <p className="text-gray-400 text-lg">AI-Driven Sleep Cycle Optimization Simulator</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Moon className="w-5 h-5 text-indigo-400" />
                Sleep Quality
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: isMonitoring ? 360 : 0 }}
                  transition={{ duration: 20, repeat: isMonitoring ? Infinity : 0, ease: "linear" }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4"
                >
                  <Brain className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{sleepScore.toFixed(0)}</div>
                <div className="text-gray-400">Sleep Score</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm">Total Sleep</span>
                  </div>
                  <span className="text-indigo-400 text-sm">{totalDuration.toFixed(1)}h</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">Efficiency</span>
                  </div>
                  <span className="text-purple-400 text-sm">92%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-pink-400" />
                    <span className="text-sm">AI Optimizing</span>
                  </div>
                  <span className={isMonitoring ? 'text-green-400' : 'text-gray-400'} text-sm">
                    {isMonitoring ? 'Active' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                AI Recommendations
              </h2>
              
              <div className="space-y-2">
                <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                  <div className="text-sm font-medium">Optimal bedtime: 10:30 PM</div>
                  <div className="text-xs text-gray-400">Based on your patterns</div>
                </div>
                <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                  <div className="text-sm font-medium">Reduce caffeine after 2 PM</div>
                  <div className="text-xs text-gray-400">Improves deep sleep</div>
                </div>
                <div className="p-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
                  <div className="text-sm font-medium">Room temp: 18-20°C</div>
                  <div className="text-xs text-gray-400">Optimal for sleep</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-400" />
                Sleep Cycle Analysis
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sleepStages.map((stage, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{stage.stage}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getStageColor(stage.stage)}`}>
                        {stage.percentage.toFixed(0)}%
                      </span>
                    </div>

                    <div className="w-full bg-white/10 rounded-full h-3 mb-3">
                      <motion.div
                        className={`h-3 rounded-full bg-gradient-to-r ${getStageColor(stage.stage)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${stage.percentage}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Duration</span>
                      <span className="text-indigo-400">{stage.duration.toFixed(1)}h</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-indigo-400">{sleepScore.toFixed(0)}</div>
            <div className="text-gray-400 text-sm">Sleep Score</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">{totalDuration.toFixed(1)}h</div>
            <div className="text-gray-400 text-sm">Total Sleep</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-pink-400">AI</div>
            <div className="text-gray-400 text-sm">Cycle Optimization</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-blue-400">92%</div>
            <div className="text-gray-400 text-sm">Efficiency</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
