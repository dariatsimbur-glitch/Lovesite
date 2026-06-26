import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type TitleProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: 'h1' | 'h2' | 'h3'
  size?: 'hero' | 'section' | 'card'
}

const sizeClasses = {
  hero: 'text-[2.75rem] leading-[1.05] sm:text-5xl md:text-6xl',
  section: 'text-3xl sm:text-4xl md:text-5xl leading-[1.1]',
  card: 'text-xl sm:text-2xl leading-snug',
}

export function Title({
  as: Component = 'h1',
  size = 'section',
  className,
  children,
  ...props
}: TitleProps) {
  return (
    <Component
      className={cn(
        'font-semibold tracking-[-0.03em] text-foreground text-balance',
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
