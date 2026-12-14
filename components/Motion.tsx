'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

// Scroll effects: compact header after scrolling, reveal-on-scroll, gentle parallax.
export function Motion() {
  const path = usePathname()
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('js')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))

    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      root.classList.toggle('scrolled', y > 40)
      if (reduce) return
      const vh = window.innerHeight
      for (const el of layers) {
        const kind = el.dataset.parallax
        if (kind === 'hero') {
          if (y < vh * 1.2) el.style.transform = `translate3d(0, ${y * 0.28}px, 0)`
        } else if (kind === 'fade') {
          el.style.opacity = String(Math.max(0, 1 - y / (vh * 0.75)))
        } else if (kind === 'band') {
          const r = el.parentElement!.getBoundingClientRect()
          if (r.bottom > 0 && r.top < vh) {
            const progress = (r.top + r.height / 2 - vh / 2) / vh
            el.style.transform = `translate3d(0, ${progress * -60}px, 0)`
          }
        }
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [path])
  return null
}

// Background video for the home hero: loads after the page, fades in once it plays.
export function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (conn?.saveData) return
    const onPlay = () => v.classList.add('is-playing')
    v.addEventListener('playing', onPlay)
    v.src = src
    v.play().catch(() => {})
    return () => v.removeEventListener('playing', onPlay)
  }, [src])
  return <video ref={ref} className="media-video" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
}
