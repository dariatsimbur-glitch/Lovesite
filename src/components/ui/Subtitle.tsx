import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type SubtitleProps = HTMLAttributes<HTMLParagraphElement> & {
  size?: 'default' | 'small'
}

const sizeClasses = {
  default: 'text-lg sm:text-xl leading-relaxed',
  small: 'text-base leading-relaxed',
}

export function Subtitle({
  size = 'default',
  className,
  children,
  ...props
}: SubtitleProps) {
  return (
    <p
      className={cn(
        'text-muted text-pretty',
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </p>
  )
}
