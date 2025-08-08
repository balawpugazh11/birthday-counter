import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ClickEffect = () => {
  const [clicks, setClicks] = useState([])

  useEffect(() => {
    const handleInteraction = (e) => {
      const newClick = {
        id: Date.now() + Math.random(),
        x: e.clientX || e.touches?.[0]?.clientX || 0,
        y: e.clientY || e.touches?.[0]?.clientY || 0,
        timestamp: Date.now()
      }
      setClicks(prev => [...prev, newClick])
    }

    // Handle both click and touch events
    document.addEventListener('click', handleInteraction)
    document.addEventListener('touchstart', handleInteraction, { passive: true })

    return () => {
      document.removeEventListener('click', handleInteraction)
      document.removeEventListener('touchstart', handleInteraction)
    }
  }, [])

  useEffect(() => {
    // Remove old clicks after 2 seconds
    const timer = setInterval(() => {
      setClicks(prev => prev.filter(click => Date.now() - click.timestamp < 2000))
    }, 100)

    return () => clearInterval(timer)
  }, [])

  const sparkleColors = [
    'bg-yellow-400', 'bg-pink-400', 'bg-blue-400', 'bg-green-400',
    'bg-purple-400', 'bg-orange-400', 'bg-red-400', 'bg-indigo-400'
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {clicks.map((click) => (
          <div key={click.id} style={{ position: 'absolute', left: click.x, top: click.y }}>
            {/* Main sparkle */}
            <motion.div
              className="absolute w-4 h-4 bg-yellow-300 rounded-full"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ 
                scale: [0, 1.5, 0],
                opacity: [1, 0.8, 0],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            
            {/* Surrounding sparkles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-2 h-2 ${sparkleColors[i % sparkleColors.length]} rounded-full`}
                style={{
                  left: Math.cos(i * Math.PI / 4) * 30,
                  top: Math.sin(i * Math.PI / 4) * 30
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ 
                  scale: [0, 1, 0],
                  opacity: [1, 0.6, 0],
                  x: [0, Math.cos(i * Math.PI / 4) * 50],
                  y: [0, Math.sin(i * Math.PI / 4) * 50]
                }}
                transition={{ 
                  duration: 1,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
              />
            ))}
            
            {/* Ripple effect */}
            <motion.div
              className="absolute w-8 h-8 border-2 border-yellow-400 rounded-full"
              style={{ left: -16, top: -16 }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ 
                scale: [0, 3],
                opacity: [1, 0]
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            
            {/* Heart emoji */}
            <motion.div
              className="absolute text-2xl"
              style={{ left: -12, top: -24 }}
              initial={{ scale: 0, y: 0, opacity: 1 }}
              animate={{ 
                scale: [0, 1.2, 1],
                y: [0, -30],
                opacity: [1, 0]
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              ❤️
            </motion.div>
            
            {/* Star emoji */}
            <motion.div
              className="absolute text-xl"
              style={{ left: 8, top: -20 }}
              initial={{ scale: 0, y: 0, opacity: 1 }}
              animate={{ 
                scale: [0, 1.2, 1],
                y: [0, -25],
                opacity: [1, 0]
              }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            >
              ⭐
            </motion.div>
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default ClickEffect
