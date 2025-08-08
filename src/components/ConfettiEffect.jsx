import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const ConfettiEffect = () => {
  const [confetti, setConfetti] = useState([])

  useEffect(() => {
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
      'bg-purple-500', 'bg-pink-500', 'bg-orange-500', 'bg-indigo-500',
      'bg-teal-500', 'bg-cyan-500'
    ]

    const generateConfetti = () => {
      const newConfetti = []
      for (let i = 0; i < 100; i++) {
        newConfetti.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: -20,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 8 + 4,
          duration: Math.random() * 3 + 2,
          delay: Math.random() * 2
        })
      }
      setConfetti(newConfetti)
    }

    generateConfetti()
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className={`confetti ${piece.color}`}
          style={{
            left: piece.x,
            top: piece.y,
            width: piece.size,
            height: piece.size
          }}
          initial={{ y: -20, opacity: 0, rotate: 0 }}
          animate={{
            y: window.innerHeight + 20,
            opacity: [0, 1, 1, 0],
            rotate: 360
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  )
}

export default ConfettiEffect
