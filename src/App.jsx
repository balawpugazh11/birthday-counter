import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CountdownTimer from './components/CountdownTimer'
import BirthdayWish from './components/BirthdayWish'
import ConfettiEffect from './components/ConfettiEffect'
import RibbonEffect from './components/RibbonEffect'
import BirthdayAudio from './components/BirthdayAudio'
import ClickEffect from './components/ClickEffect'
import TestMode from './components/TestMode'

function App() {
  const [isBirthday, setIsBirthday] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  
  // Set to Babisha's actual birthday - August 9, 2025
  const targetDate = new Date('2025-08-09T00:00:00')

  useEffect(() => {
    const checkBirthday = () => {
      const now = new Date()
      if (now >= targetDate && !isBirthday) {
        setIsBirthday(true)
        setTimeout(() => {
          setShowCelebration(true)
          setIsAudioPlaying(true)
        }, 1000)
      }
    }

    checkBirthday()
    const interval = setInterval(checkBirthday, 1000)

    return () => clearInterval(interval)
  }, [targetDate, isBirthday])

  const handleTestCelebration = () => {
    setShowCelebration(true)
    setIsAudioPlaying(true)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!showCelebration ? (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <CountdownTimer targetDate={targetDate} />
            <TestMode onTestCelebration={handleTestCelebration} />
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="min-h-screen relative"
          >
            <ConfettiEffect />
            <RibbonEffect />
            <BirthdayWish />
            <BirthdayAudio isPlaying={isAudioPlaying} />
            <ClickEffect />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
