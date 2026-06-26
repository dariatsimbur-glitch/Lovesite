import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AmbientBackground } from '@/components/layout/AmbientBackground'

const lines = [
  'Before we begin...',
  'Thank you.',
  'For every smile.',
  'For every hug.',
  'For every moment.',
  'Ready?',
]

type BeforeBeginSceneProps = {
  visible: boolean
  onComplete: () => void
}

export function BeforeBeginScene({ visible, onComplete }: BeforeBeginSceneProps) {
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!visible) return

    setIndex(0)
    setLeaving(false)

    const timers: ReturnType<typeof setTimeout>[] = []

    lines.forEach((_, lineIndex) => {
      timers.push(setTimeout(() => setIndex(lineIndex), lineIndex * 1900))
    })

    timers.push(
      setTimeout(() => setLeaving(true), lines.length * 1900 + 700),
    )

    timers.push(
      setTimeout(() => onComplete(), lines.length * 1900 + 1800),
    )

    return () => timers.forEach(clearTimeout)
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && !leaving && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-black"
        >
          <AmbientBackground variant="loading" />

          <motion.p
            key={lines[index]}
            initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -18, filter: 'blur(10px)' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="px-6 text-center text-3xl font-light tracking-tight text-white sm:text-6xl"
          >
            {lines[index]}
          </motion.p>
        </motion.section>
      )}
    </AnimatePresence>
  )
}