import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type LetterEnvelopeProps = HTMLAttributes<HTMLDivElement> & {
  isOpen?: boolean
  label?: string
}

export function LetterEnvelope({
  isOpen = false,
  label = 'Письмо',
  className,
  ...props
}: LetterEnvelopeProps) {
  return (
    <div
      className={cn('group relative inline-flex flex-col items-center gap-4', className)}
      {...props}
    >
      <motion.div
        animate={{ y: isOpen ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={cn(
          'relative flex h-28 w-44 items-center justify-center rounded-[var(--radius-card)]',
          'border border-border bg-card backdrop-blur-xl',
          'shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_60px_rgba(0,0,0,0.35)]',
        )}
      >
        <motion.div
          animate={{ rotateX: isOpen ? -28 : 0, y: isOpen ? -8 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          style={{ transformOrigin: 'top center' }}
          className="absolute inset-x-4 top-4 h-10 rounded-t-lg border border-border bg-accent-soft"
        />
        <Mail
          className="text-accent transition-transform duration-500 group-hover:scale-110"
          size={36}
          strokeWidth={1.5}
        />
      </motion.div>
      <span className="text-sm font-medium tracking-wide text-muted">{label}</span>
    </div>
  )
}
