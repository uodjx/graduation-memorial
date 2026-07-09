"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WelcomeScreen from '@/components/sections/WelcomeScreen'
import HomePage from '@/components/sections/HomePage'

export default function Page() {
  const [entered, setEntered] = useState(false)

  return (
    <AnimatePresence mode="wait">
      {!entered ? (
        <WelcomeScreen key="welcome" onEnter={() => setEntered(true)} />
      ) : (
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <HomePage />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
