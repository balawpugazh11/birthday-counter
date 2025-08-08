import { motion } from 'framer-motion'

const TestMode = ({ onTestCelebration }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-50 hidden md:block"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onTestCelebration}
        className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full shadow-lg font-medium text-sm"
      >
        🎉 Test Celebration
      </motion.button>
    </motion.div>
  )
}

export default TestMode
