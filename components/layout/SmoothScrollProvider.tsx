'use client'
import { ReactNode, useEffect } from 'react'
import Lenis from '@studio-freight/lenis' // lenis package name
// Note: package 'lenis' works but some bundlers reference @studio-freight/lenis

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new (Lenis as any)({
      duration: 1.2,
      smooth: true,
    })
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return <>{children}</>
}
