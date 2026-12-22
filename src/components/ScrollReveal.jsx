import { useEffect, useRef, useState } from 'react'

export default function ScrollReveal({
  as: Element = 'div',
  children,
  className = '',
  delay = 0,
  variant = 'up',
  style,
  ...props
}) {
  const elementRef = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      const frame = window.requestAnimationFrame(() => setRevealed(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.unobserve(element)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Element
      ref={elementRef}
      data-revealed={revealed}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      className={`scroll-reveal scroll-reveal--${variant} ${className}`}
      {...props}
    >
      {children}
    </Element>
  )
}
