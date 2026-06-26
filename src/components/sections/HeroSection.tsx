import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { AmbientBackground } from '@/components/layout/AmbientBackground'
import { heroContent } from '@/data/siteContent'

type HeroSectionProps = {
  isVisible?: boolean
}

export function HeroSection({ isVisible = true }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [imageError, setImageError] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22])
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [0.95, 0.8, 0.45])
  const textY = useTransform(scrollYProgress, [0, 0.65], ['0%', '-18%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0])

  return (
    <section ref={sectionRef} className="relative h-[185vh] bg-black">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <AmbientBackground variant="hero" />

        <motion.div
          initial={{ opacity: 0, scale: 1.08, filter: 'blur(18px)' }}
          animate={
            isVisible
              ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
              : { opacity: 0, scale: 1.08, filter: 'blur(18px)' }
          }
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div
            style={{ scale: imageScale, y: imageY, opacity: imageOpacity }}
            className="absolute inset-[-8%]"
          >
            {!imageError ? (
              <img
                src={heroContent.image}
                alt={heroContent.imageAlt}
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-pink-500/20">
                <span className="px-6 text-center text-sm tracking-wide text-white/50">
                  Добавьте hero.jpg в public/photos/
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.12)_35%,rgba(0,0,0,0.88)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black/95" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70" />

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={
              isVisible
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 24, filter: 'blur(10px)' }
            }
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 text-[11px] font-medium tracking-[0.38em] text-white/55 uppercase"
          >
            Chapter I
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 34, filter: 'blur(12px)' }}
            animate={
              isVisible
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 34, filter: 'blur(12px)' }
            }
            transition={{ duration: 1.35, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl text-6xl font-light tracking-[-0.08em] text-white sm:text-8xl md:text-9xl"
          >
            The Beginning
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
            animate={
              isVisible
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 28, filter: 'blur(10px)' }
            }
            transition={{ duration: 1.35, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex max-w-xl flex-col items-center gap-5"
          >
            <p className="text-sm font-medium tracking-[0.28em] text-white/45 uppercase">
              {heroContent.date ?? 'Our first chapter'}
            </p>

            <p className="text-xl font-light leading-relaxed text-white/78 sm:text-2xl">
              I didn&apos;t know it yet...
              <br />
              but this day would change everything.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: scrollOpacity }}
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        >
          <motion.p
            animate={{ opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[10px] font-medium tracking-[0.3em] text-white/45 uppercase"
          >
            Scroll to continue
          </motion.p>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-10 w-px bg-gradient-to-b from-transparent via-white/45 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}