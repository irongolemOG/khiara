'use client'

import { useEffect, useRef, ReactNode } from 'react'

interface AnimateOnScrollProps {
  children: ReactNode
  className?: string
  direction?: 'up' | 'left' | 'right'
  delay?: number
}

export default function AnimateOnScroll({
  children,
  className = '',
  direction = 'up',
  delay = 0,
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const dirClass =
    direction === 'left'
      ? 'anim-fade-left'
      : direction === 'right'
      ? 'anim-fade-right'
      : 'anim-fade-up'

  const delayStyle = delay ? { transitionDelay: `${delay}ms` } : {}

  return (
    <div ref={ref} className={`${dirClass} ${className}`} style={delayStyle}>
      {children}
    </div>
  )
}
