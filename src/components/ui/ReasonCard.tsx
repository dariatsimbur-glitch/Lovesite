import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { GlassCard } from './GlassCard'
import { Subtitle } from './Subtitle'
import { Title } from './Title'

type ReasonCardProps = HTMLAttributes<HTMLDivElement> & {
  title: string
  description: string
  icon?: LucideIcon
  index?: number
}

export function ReasonCard({
  title,
  description,
  icon: Icon,
  index = 0,
  className,
  ...props
}: ReasonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <GlassCard className={cn('flex flex-col gap-5', className)} {...props}>
        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-accent-soft">
            <Icon className="text-accent" size={22} strokeWidth={1.75} />
          </div>
        )}
        <div className="space-y-3">
          <Title as="h3" size="card">{title}</Title>
          <Subtitle size="small">{description}</Subtitle>
        </div>
      </GlassCard>
    </motion.div>
  )
}
