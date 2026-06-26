import { motion } from 'framer-motion'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { GlassCard } from './GlassCard'

type StatsCardProps = HTMLAttributes<HTMLDivElement> & {
  value: string | number
  label: string
  index?: number
}

export function StatsCard({
  value,
  label,
  index = 0,
  className,
  ...props
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <GlassCard
        padding="compact"
        className={cn('text-center', className)}
        {...props}
      >
        <p className="text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
          {value}
        </p>
        <p className="mt-3 text-sm font-medium tracking-wide text-muted uppercase">
          {label}
        </p>
      </GlassCard>
    </motion.div>
  )
}
