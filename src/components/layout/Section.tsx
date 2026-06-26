import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  spacing?: 'default' | 'compact' | 'hero'
}

const spacingClasses = {
  default: 'py-[var(--spacing-section-sm)] sm:py-[var(--spacing-section)]',
  compact: 'py-16 sm:py-20',
  hero: 'py-24 sm:py-32 md:py-40',
}

export function Section({
  children,
  className,
  spacing = 'default',
  ...props
}: SectionProps) {
  return (
    <section
      className={cn('relative w-full', spacingClasses[spacing], className)}
      {...props}
    >
      {children}
    </section>
  )
}
