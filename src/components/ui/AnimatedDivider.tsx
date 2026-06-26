import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

type AnimatedDividerProps = {
  className?: string
  align?: 'center' | 'start'
}

export function AnimatedDivider({ className, align = 'center' }: AnimatedDividerProps) {
  return (
    <div
      className={cn(
        'flex w-full items-center',
        align === 'center' ? 'justify-center' : 'justify-start',
        className,
      )}
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-px w-full max-w-xs origin-left bg-gradient-to-r from-transparent via-white/25 to-transparent sm:max-w-sm"
      />
    </div>
  )
}
