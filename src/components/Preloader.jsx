import { useEffect, useState } from 'react'

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 0
  )
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    let frameId
    let exitTimeout

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      exitTimeout = window.setTimeout(() => setExiting(true), 200)
      return () => window.clearTimeout(exitTimeout)
    }

    const duration = 1750
    const startedAt = performance.now()
    const updateCount = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const easedProgress = 1 - (1 - progress) ** 3
      setCount(Math.floor(easedProgress * 100))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(updateCount)
        return
      }

      setCount(100)
      exitTimeout = window.setTimeout(() => setExiting(true), 200)
    }

    frameId = window.requestAnimationFrame(updateCount)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.clearTimeout(exitTimeout)
    }
  }, [])

  const finishExit = (event) => {
    if (
      event.target === event.currentTarget &&
      event.animationName === 'preloader-fade-out'
    ) {
      onComplete()
    }
  }

  return (
    <div
      className={`preloader ${exiting ? 'preloader--exiting' : ''}`}
      onAnimationEnd={finishExit}
    >
      <svg
        className="preloader__wireframe"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="preloader-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(60, 74, 56, 0.25)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          x="180"
          y="180"
          width="640"
          height="550"
          fill="url(#preloader-grid)"
          stroke="rgba(60, 74, 56, 0.25)"
          strokeWidth="1"
        />
        <path
          d="M0 0 180 180 M1000 0 820 180 M0 1000 180 730 M1000 1000 820 730 M0 0 0 1000 M1000 0 1000 1000 M0 350 180 350 M0 550 180 550 M1000 350 820 350 M1000 550 820 550 M350 0 350 180 M650 0 650 180 M350 1000 350 730 M650 1000 650 730"
          fill="none"
          stroke="rgba(60, 74, 56, 0.25)"
          strokeWidth="1"
        />
      </svg>

      <div className="preloader__logo" aria-hidden="true">
        firanda.
      </div>

      <video
        className="preloader__image"
        src="/images/Aesthetic.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />

      <div
        className="preloader__counter"
        role="status"
        aria-label={`Loading ${count}%`}
      >
        {String(count).padStart(3, '0')}
      </div>
    </div>
  )
}
