import { useEffect, useRef, useState } from 'react'
import { useLocation, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
import AboutPage from './pages/AboutPage'
import AllProjectsPage from './pages/AllProjectsPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'

export default function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [themeWipeTarget, setThemeWipeTarget] = useState(null)
  const [themeSnap, setThemeSnap] = useState(false)
  const themeSnapTimeout = useRef(null)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    return () => window.clearTimeout(themeSnapTimeout.current)
  }, [])

  const toggleTheme = () => {
    if (themeWipeTarget !== null) return
    setThemeWipeTarget(!darkMode)
  }

  const finishThemeWipe = () => {
    if (themeWipeTarget === null) return

    setThemeSnap(true)
    setDarkMode(themeWipeTarget)
    setThemeWipeTarget(null)
    window.clearTimeout(themeSnapTimeout.current)
    themeSnapTimeout.current = window.setTimeout(() => setThemeSnap(false), 50)
  }

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  const page =
    pathname === '/about.html'
      ? 'about'
      : pathname === '/projects.html'
        ? 'projects'
        : pathname === '/contact.html'
          ? 'contact'
          : 'home'

  return (
    <div
      data-theme={darkMode ? 'dark' : 'light'}
      className={`${themeSnap ? 'theme-snap' : ''} min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-[#240606] text-[#B9C5B1] selection:bg-[#B9C5B1] selection:text-[#240606]'
          : 'bg-[#B9C5B1] text-[#590D0D] selection:bg-[#590D0D] selection:text-[#B9C5B1]'
      }`}
    >
      <Navbar darkMode={darkMode} onToggleTheme={toggleTheme} page={page} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage darkMode={darkMode} />} />
          <Route path="/index.html" element={<HomePage darkMode={darkMode} />} />
          <Route path="/about.html" element={<AboutPage darkMode={darkMode} />} />
          <Route
            path="/projects.html"
            element={<AllProjectsPage darkMode={darkMode} />}
          />
          <Route path="/contact.html" element={<ContactPage darkMode={darkMode} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Contact darkMode={darkMode} showContactSection={page === 'home'} />

      {themeWipeTarget !== null && (
        <div
          aria-hidden="true"
          className={`theme-wipe ${
            themeWipeTarget ? 'theme-wipe-dark' : 'theme-wipe-light'
          }`}
          onAnimationEnd={finishThemeWipe}
        />
      )}
    </div>
  )
}
