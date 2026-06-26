import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  size?: 'default' | 'narrow' | 'wide'
}

const sizeClasses = {
  default: 'max-w-3xl',
  narrow: 'max-w-xl',
  wide: 'max-w-5xl',
}

export function Container({
  children,
  className,
  size = 'default',
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 sm:px-8',
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
