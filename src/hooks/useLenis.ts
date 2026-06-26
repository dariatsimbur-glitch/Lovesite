import { useEffect } from 'react'
import Lenis from 'lenis'

type LenisOptions = ConstructorParameters<typeof Lenis>[0]

const defaultOptions: LenisOptions = {
  duration: 1.4,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 1.2,
}

export function useLenis(enabled = true, options?: LenisOptions) {
  useEffect(() => {
    if (!enabled) return

    const lenis = new Lenis({ ...defaultOptions, ...options })

    let frameId = 0

    const raf = (time: number) => {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [enabled])
}
