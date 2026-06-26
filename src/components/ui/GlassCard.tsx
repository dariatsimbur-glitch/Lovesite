import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  padding?: 'default' | 'compact' | 'none'
}

const paddingClasses = {
  default: 'p-8 sm:p-10',
  compact: 'p-6 sm:p-8',
  none: 'p-0',
}

export function GlassCard({
  children,
  className,
  padding = 'default',
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-card)] border border-border bg-card backdrop-blur-2xl',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
