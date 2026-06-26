import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type PhotoFrameProps = {
  src?: string
  alt?: string
  aspect?: 'square' | 'portrait' | 'landscape'
  className?: string
  children?: ReactNode
}

const aspectClasses = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[16/10]',
}

export function PhotoFrame({
  src,
  alt = '',
  aspect = 'portrait',
  className,
  children,
}: PhotoFrameProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-card',
        'shadow-[0_24px_80px_rgba(0,0,0,0.45)]',
        aspectClasses[aspect],
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-white/[0.03]">
          <span className="text-sm text-muted">Фото</span>
        </div>
      )}
      {children}
    </motion.div>
  )
}
