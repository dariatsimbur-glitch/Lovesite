import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AmbientBackground } from '@/components/layout/AmbientBackground'
import { Button } from '@/components/ui/Button'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { cn } from '@/lib/cn'

const STEP_DURATION_MS = 2400
const INTRO_DELAY_MS = 1200
const BUTTON_DELAY_MS = 3600

const steps = [
  { title: 'Searching memories...', result: 'Complete' },
  { title: 'Finding your smile...', result: 'Found' },
  { title: 'Calculating happiness...', result: '∞' },
  { title: 'Preparing your story...', result: 'Done' },
]

const escapeMessages = [
  'Nice try 😄',
  'Come on...',
  'You are really trying 😂',
  'I spent way too much time making this ❤️',
  "You can't escape now.",
]

type LoadingScreenProps = {
  visible: boolean
  onBegin: () => void
  onExitComplete?: () => void
}

export function LoadingScreen({
  visible,
  onBegin,
  onExitComplete,
}: LoadingScreenProps) {
  const [stepIndex, setStepIndex] = useState(0)
  const [showIntroText, setShowIntroText] = useState(false)
  const [showButtons, setShowButtons] = useState(false)
  const [escapeCount, setEscapeCount] = useState(0)
  const [notNowPosition, setNotNowPosition] = useState({ x: 0, y: 0 })
  const [notNowGone, setNotNowGone] = useState(false)

  useBodyScrollLock(visible)

  useEffect(() => {
    if (!visible) return

    const timers: ReturnType<typeof setTimeout>[] = []

    steps.forEach((_, index) => {
      timers.push(setTimeout(() => setStepIndex(index), index * STEP_DURATION_MS))
    })

    timers.push(
      setTimeout(
        () => setShowIntroText(true),
        steps.length * STEP_DURATION_MS + INTRO_DELAY_MS,
      ),
    )

    timers.push(
      setTimeout(
        () => setShowButtons(true),
        steps.length * STEP_DURATION_MS + BUTTON_DELAY_MS,
      ),
    )

    return () => timers.forEach(clearTimeout)
  }, [visible])

  const moveNotNow = () => {
    if (notNowGone) return

    const nextCount = escapeCount + 1
    setEscapeCount(nextCount)

    if (nextCount >= 10) {
      setTimeout(() => setNotNowGone(true), 900)
      return
    }

    const distance = Math.min(24 + nextCount * 16, 130)
    const direction = nextCount % 2 === 0 ? 1 : -1

    setNotNowPosition({
      x: direction * distance,
      y: Math.sin(nextCount) * 28,
    })
  }

  const currentStep = steps[stepIndex]
  const message =
    escapeCount > 0
      ? escapeMessages[Math.min(escapeCount - 1, escapeMessages.length - 1)]
      : ''

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black"
        >
          <AmbientBackground variant="loading" />

          <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center">
            {!showIntroText && (
              <motion.div
                key={stepIndex}
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel w-full rounded-[var(--radius-card)] px-8 py-12"
              >
                <p className="mb-7 text-sm font-light tracking-[0.22em] text-white/55 uppercase">
                  Initializing
                </p>

                <h1 className="mb-8 text-2xl font-light tracking-tight text-white sm:text-4xl">
                  {currentStep.title}
                </h1>

                <div className="mx-auto mb-6 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    key={stepIndex}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-white/80 shadow-[0_0_30px_rgba(255,92,138,0.55)]"
                  />
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.8 }}
                  className="text-lg text-white/80"
                >
                  {currentStep.result}
                </motion.p>
              </motion.div>
            )}

            {showIntroText && (
              <motion.div
                initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <h1 className="max-w-lg text-4xl font-light tracking-tight text-white sm:text-6xl">
                  I made something for you.
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={
                    showButtons ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
                  }
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-12 flex flex-col items-center gap-5"
                >
                  <Button
  onClick={() => {
    const audio = new Audio('/music/love.mp3')
    audio.loop = true
    audio.volume = 0.2
    audio.play()

    onBegin()
  }}
  className={cn(
    'min-w-[180px] shadow-[0_0_55px_rgba(255,92,138,0.45)]',
    escapeCount >= 10 && 'scale-105',
  )}
>
  {escapeCount >= 10 ? "Let's start ❤️" : 'Begin'}
</Button>

                  <div className="relative h-24 w-[320px]">
                    <AnimatePresence mode="wait">
                      {escapeCount > 0 && !notNowGone && (
                        <motion.p
                          key={message}
                          initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                          transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute left-1/2 top-0 w-full -translate-x-1/2 text-xs text-white/50"
                        >
                          {message}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {notNowGone && (
                        <motion.p
                          initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                          transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute left-1/2 top-0 w-full -translate-x-1/2 text-xs text-white/55"
                        >
                          Now there's only one option.
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {!notNowGone && (
                        <motion.button
                          type="button"
                          onMouseEnter={moveNotNow}
                          onMouseMove={moveNotNow}
                          onClick={moveNotNow}
                          animate={notNowPosition}
                          exit={{
                            opacity: 0,
                            scale: 0.4,
                            y: -18,
                            filter: 'blur(10px)',
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 75,
                            damping: 22,
                            mass: 1.2,
                          }}
                          className="absolute left-1/2 top-10 -translate-x-1/2 rounded-full border border-white/10 px-5 py-2 text-sm text-white/45 backdrop-blur-md transition hover:text-white/70"
                        >
                          Not now
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}