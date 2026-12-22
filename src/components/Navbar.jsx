import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import RollingText from './RollingText'
import YoutubeLinks from './YoutubeLinks'

const cities = [
  { name: 'JAKARTA', timeZone: 'Asia/Jakarta', zone: 'WIB' },
  { name: 'MAKKAH', timeZone: 'Asia/Riyadh', zone: 'AST' },
  { name: 'TOKYO', timeZone: 'Asia/Tokyo', zone: 'JST' },
  { name: 'LONDON', timeZone: 'Europe/London', zone: 'GMT' },
]

const navigationItems = [
  { number: '01', label: 'about', href: '/about' },
  { number: '02', label: 'projects', href: '/projects' },
  { number: '03', label: 'contact', href: '/contact' },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/firnotbad_/' },
  { label: 'YouTube' },
  { label: 'GitHub', href: 'https://github.com/FirandaAR' },
]

function TickerItems({ darkMode, times }) {
  return (
    <div className="flex shrink-0 items-center gap-5 px-3 font-mono text-[10px] uppercase tracking-wider sm:text-xs">
      {cities.map((city, index) => (
        <span key={city.name} className="flex items-center gap-5">
          {index > 0 && <span aria-hidden="true">/</span>}
          <span
            className={`whitespace-nowrap ${
              index === 0
                ? `px-2.5 py-1 font-semibold ${
                    darkMode
                      ? 'bg-[#B9C5B1] text-[#2B0707]'
                      : 'bg-[#590D0D] text-[#E4E8DF]'
                  }`
                : ''
            }`}
          >
            {city.name} {times[city.name] || '--:--:--'} {city.zone}
          </span>
        </span>
      ))}
      <span aria-hidden="true">/</span>
    </div>
  )
}

export default function Navbar({
  darkMode,
  onToggleTheme,
  isRevealed,
  onLogoClick,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [times, setTimes] = useState({})

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const nextTimes = Object.fromEntries(
        cities.map(({ name, timeZone }) => [
          name,
          new Intl.DateTimeFormat('en-GB', {
            timeZone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hourCycle: 'h23',
          }).format(now),
        ])
      )
      setTimes(nextTimes)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const headerClass = darkMode
    ? 'bg-[#240606] border-[#4A1515] text-[#B9C5B1]'
    : 'bg-[#B9C5B1] border-[#8E9B87] text-[#590D0D]'
  const menuClass = darkMode
    ? 'bg-[#590D0D] text-[#B9C5B1]'
    : 'bg-[#B9C5B1] text-[#590D0D]'
  const inverseHoverClass = darkMode
    ? 'hover:bg-[#B9C5B1] hover:text-[#240606] focus-visible:bg-[#B9C5B1] focus-visible:text-[#240606]'
    : 'hover:bg-[#590D0D] hover:text-[#B9C5B1] focus-visible:bg-[#590D0D] focus-visible:text-[#B9C5B1]'

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
          isRevealed ? 'navbar-intro' : 'navbar-preloading'
        } ${headerClass}`}
      >
        <div className="flex h-14 w-full items-stretch">
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault()
              onLogoClick()
            }}
            aria-label="Firanda home"
            className={`roll-button flex items-center border-r px-4 text-2xl font-black lowercase tracking-tighter sm:px-6 lg:w-1/4 lg:shrink-0 ${
              darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
            }`}
          >
            <RollingText>firanda.</RollingText>
          </Link>

          <div className="flex min-w-0 flex-1 items-center overflow-hidden lg:w-1/2 lg:flex-none">
            <div
              className="animate-marquee flex items-center whitespace-nowrap"
              aria-hidden="true"
            >
              <TickerItems darkMode={darkMode} times={times} />
              <TickerItems darkMode={darkMode} times={times} />
            </div>
          </div>

          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            aria-pressed={darkMode}
            className={`roll-button group flex cursor-pointer items-center justify-end gap-2.5 border-l px-3 pr-6 font-mono text-[10px] uppercase tracking-widest transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-current sm:pr-7 sm:text-xs lg:w-1/5 lg:shrink-0 lg:pr-8 ${inverseHoverClass} ${
              darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
            }`}
          >
            <RollingText>{darkMode ? 'DARK' : 'LIGHT'}</RollingText>
            <span className="relative inline-block h-3 w-3 border border-current before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:origin-left before:bg-current" />
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            className={`flex cursor-pointer items-center justify-center border-l px-4 transition-colors sm:px-5 lg:w-[5%] lg:shrink-0 lg:px-0 ${inverseHoverClass} ${
              darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
            }`}
          >
            <span className="sr-only">Open menu</span>
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span className="block h-px w-6 bg-current" />
              <span className="block h-px w-6 bg-current" />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <aside
          id="primary-navigation"
          aria-label="Site navigation"
          className={`animate-menu-in fixed inset-y-0 right-0 z-60 flex h-dvh w-full flex-col overflow-y-auto border-l border-current/20 sm:w-[34vw] sm:min-w-88 sm:max-w-160 ${menuClass}`}
        >
          <div className="flex h-24 shrink-0 justify-end border-b border-current/20">
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className={`flex w-24 items-center justify-center border-l border-current/20 transition-colors ${inverseHoverClass}`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-7 w-7 fill-none stroke-current"
                strokeWidth="1.5"
              >
                <path d="M4 4l16 16M20 4L4 20" />
              </svg>
            </button>
          </div>

          <nav className="flex min-h-0 flex-1 flex-col">
            {navigationItems.map(({ number, label, href }, index) => (
              <Link
                key={label}
                to={href}
                onClick={() => setMenuOpen(false)}
                className={`roll-button group flex flex-1 items-center gap-5 border-b border-current/20 px-6 transition-colors duration-300 ${inverseHoverClass}`}
              >
                <span className="font-mono text-[10px] tracking-widest">
                  {number}
                </span>
                <span className="text-4xl font-extrabold lowercase tracking-tight sm:text-5xl">
                  <RollingText direction={index % 2 === 0 ? 'up' : 'down'}>
                    {label}
                  </RollingText>
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex min-h-24 shrink-0 items-center justify-between gap-4 px-5 font-mono text-[10px] uppercase tracking-widest sm:px-7 sm:text-xs">
            {socialLinks.map(({ label, href }, index) => (
              label === 'YouTube' ? (
                <YoutubeLinks key={label} darkMode={darkMode} />
              ) : (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="roll-button inline-block"
                >
                  <RollingText direction={index % 2 === 0 ? 'up' : 'down'}>
                    {label}
                  </RollingText>
                </a>
              )
            ))}
          </div>
        </aside>
      )}
    </>
  )
}
