import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const RibbonEffect = () => {
  const [ribbons, setRibbons] = useState([])

  useEffect(() => {
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
      'bg-purple-500', 'bg-pink-500', 'bg-orange-500', 'bg-indigo-500',
      'bg-teal-500', 'bg-cyan-500', 'bg-rose-500', 'bg-emerald-500'
    ]

    const generateRibbons = () => {
      const newRibbons = []
      for (let i = 0; i < 50; i++) {
        newRibbons.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 20 + 10,
          rotation: Math.random() * 360,
          delay: Math.random() * 2
        })
      }
      setRibbons(newRibbons)
    }

    generateRibbons()
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {ribbons.map((ribbon) => (
        <motion.div
          key={ribbon.id}
          className={`absolute ${ribbon.color} rounded-full`}
          style={{
            left: ribbon.x,
            top: ribbon.y,
            width: ribbon.size,
            height: ribbon.size,
            transform: `rotate(${ribbon.rotation}deg)`
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 1.2, 1],
            opacity: [0, 1, 0.8],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 1.5,
            delay: ribbon.delay,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  )
}

export default RibbonEffect
