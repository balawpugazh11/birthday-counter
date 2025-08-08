import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const target = new Date(targetDate).getTime()
      const difference = target - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      } else {
        // Ensure we don't show negative numbers
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    // Calculate immediately
    calculateTimeLeft()
    
    // Set up interval
    const timer = setInterval(calculateTimeLeft, 1000)

    // Cleanup
    return () => clearInterval(timer)
  }, [targetDate])

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="text-center max-w-4xl mx-auto"
    >
      <motion.h1 
        variants={itemVariants}
        className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8"
      >
        🎉 Chechi's Birthday Countdown 🎉
      </motion.h1>
      
      <motion.p 
        variants={itemVariants}
        className="text-xl md:text-2xl text-white/80 mb-12"
      >
        Counting down to Babisha's special day!
      </motion.p>

      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
      >
        <motion.div variants={itemVariants} className="countdown-card p-6 md:p-8">
          <div className="countdown-number">{timeLeft.days}</div>
          <div className="countdown-label">Days</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="countdown-card p-6 md:p-8">
          <div className="countdown-number">{timeLeft.hours.toString().padStart(2, '0')}</div>
          <div className="countdown-label">Hours</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="countdown-card p-6 md:p-8">
          <div className="countdown-number">{timeLeft.minutes.toString().padStart(2, '0')}</div>
          <div className="countdown-label">Minutes</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="countdown-card p-6 md:p-8">
          <div className="countdown-number">{timeLeft.seconds.toString().padStart(2, '0')}</div>
          <div className="countdown-label">Seconds</div>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="mt-12 text-white/60 text-sm md:text-base"
      >
        <p>🎂 Babisha's 23rd Birthday 🎂</p>
        <p className="mt-2">August 9, 2025</p>
      </motion.div>

      <motion.div 
        variants={itemVariants}
        className="mt-8 text-white/40 text-xs md:text-sm"
      >
        <p>Made with ❤️ by Bala</p>
      </motion.div>
    </motion.div>
  )
}

export default CountdownTimer
