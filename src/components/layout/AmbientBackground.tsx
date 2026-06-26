import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

type AmbientBackgroundProps = {
  variant?: 'hero' | 'loading'
  className?: string
}

export function AmbientBackground({
  variant = 'hero',
  className,
}: AmbientBackgroundProps) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
      aria-hidden="true"
    >
      <motion.div
        animate={{
          x: [0, 24, -12, 0],
          y: [0, -18, 12, 0],
          scale: [1, 1.06, 0.98, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={cn(
          'absolute -top-[20%] left-[-10%] h-[55%] w-[70%] rounded-full blur-[100px]',
          variant === 'hero'
            ? 'bg-[rgba(255,92,138,0.22)]'
            : 'bg-[rgba(255,92,138,0.08)]',
        )}
      />
      <motion.div
        animate={{
          x: [0, -20, 16, 0],
          y: [0, 14, -20, 0],
          scale: [1, 0.95, 1.04, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={cn(
          'absolute top-[10%] right-[-15%] h-[50%] w-[65%] rounded-full blur-[110px]',
          variant === 'hero'
            ? 'bg-[rgba(110,92,230,0.2)]'
            : 'bg-[rgba(110,92,230,0.06)]',
        )}
      />
      <motion.div
        animate={{
          x: [0, 18, -14, 0],
          y: [0, -10, 18, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={cn(
          'absolute bottom-[-10%] left-[20%] h-[45%] w-[55%] rounded-full blur-[120px]',
          variant === 'hero'
            ? 'bg-[rgba(90,200,250,0.14)]'
            : 'bg-[rgba(90,200,250,0.05)]',
        )}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(255,255,255,0.04),transparent_55%)]" />
      <div className="absolute inset-0 bg-background/20" />
    </div>
  )
}
