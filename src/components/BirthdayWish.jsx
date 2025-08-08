import { motion } from 'framer-motion'

const BirthdayWish = () => {
  const balloons = [
    { id: 1, color: 'bg-red-500', left: '5%', delay: 0 },
    { id: 2, color: 'bg-blue-500', left: '15%', delay: 0.5 },
    { id: 3, color: 'bg-green-500', left: '25%', delay: 1 },
    { id: 4, color: 'bg-yellow-500', left: '35%', delay: 1.5 },
    { id: 5, color: 'bg-purple-500', left: '45%', delay: 2 },
    { id: 6, color: 'bg-pink-500', left: '55%', delay: 2.5 },
    { id: 7, color: 'bg-orange-500', left: '65%', delay: 3 },
    { id: 8, color: 'bg-indigo-500', left: '75%', delay: 3.5 },
    { id: 9, color: 'bg-teal-500', left: '85%', delay: 4 },
    { id: 10, color: 'bg-cyan-500', left: '95%', delay: 4.5 },
  ]

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Floating Balloons - Behind everything */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {balloons.map((balloon) => (
          <motion.div
            key={balloon.id}
            className={`absolute w-6 h-8 ${balloon.color} rounded-full animate-float`}
            style={{ 
              left: balloon.left, 
              top: '15%',
              zIndex: 10
            }}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: balloon.delay,
              duration: 2,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {/* Main Content - Above balloons */}
      <motion.div
        className="text-center relative z-20"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Birthday Image */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="relative inline-block">
            <motion.img
              src="/me.jpg"
              alt="Babisha (Chechi)"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-white/30 shadow-2xl"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 1.5 }}
            />
            <motion.div
              className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ duration: 0.8, delay: 2 }}
            >
              🎂
            </motion.div>
          </div>
        </motion.div>

        {/* Birthday Message */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl lg:text-8xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-yellow-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            Happy Birthday Chechi! 🎉
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 3 }}
          >
            🎂 Wishing the most amazing Chechi a fantastic 23rd birthday! 🎂
          </motion.p>
          
          <motion.p
            className="text-lg md:text-xl text-white/80 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 3.5 }}
          >
            May your 23rd year be filled with joy, laughter, and wonderful surprises! 🌟
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-white/80 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 4 }}
          >
            Here's to another amazing year, Chechi! 🥂✨
          </motion.p>
        </motion.div>

        {/* Celebration Emojis */}
        <motion.div
          className="mt-12 flex justify-center space-x-4 text-4xl md:text-6xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4.5 }}
        >
          <motion.span
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 4.7 }}
          >
            🎈
          </motion.span>
          <motion.span
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 4.9 }}
          >
            🎊
          </motion.span>
          <motion.span
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 5.1 }}
          >
            🎁
          </motion.span>
          <motion.span
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 5.3 }}
          >
            ⭐
          </motion.span>
          <motion.span
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 5.5 }}
          >
            🎂
          </motion.span>
        </motion.div>

        {/* Bala's Signature */}
        <motion.div
          className="mt-16 text-white/50 text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 6 }}
        >
          <p>Made with ❤️ by Bala for Chechi</p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default BirthdayWish
