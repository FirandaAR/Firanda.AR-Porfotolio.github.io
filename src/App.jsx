import { useEffect, useRef, useState } from 'react'
import { useLocation, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
import AboutPage from './pages/AboutPage'
import AllProjectsPage from './pages/AllProjectsPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ProjectCollectionPage from './pages/ProjectCollectionPage'

export default function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [themeWipeTarget, setThemeWipeTarget] = useState(null)
  const [themeSnap, setThemeSnap] = useState(false)
  const themeSnapTimeout = useRef(null)
  const { pathname } = useLocation()
  const routePath = pathname.replace(/\/+$/, '') || '/'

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
    window.scrollTo(0, 0)
  }, [routePath])
  const page =
    routePath === '/about'
      ? 'about'
      : routePath === '/projects' || routePath.startsWith('/projects/')
        ? 'projects'
        : routePath === '/contact'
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
      <Navbar darkMode={darkMode} onToggleTheme={toggleTheme} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage darkMode={darkMode} />} />
          <Route path="/about" element={<AboutPage darkMode={darkMode} />} />
          <Route
            path="/projects"
            element={<AllProjectsPage darkMode={darkMode} />}
          />
          <Route
            path="/projects/:projectId"
            element={<ProjectCollectionPage darkMode={darkMode} />}
          />
          <Route path="/contact" element={<ContactPage darkMode={darkMode} />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route
            path="/projects.html"
            element={<Navigate to="/projects" replace />}
          />
          <Route
            path="/contact.html"
            element={<Navigate to="/contact" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Contact
        darkMode={darkMode}
        showContactSection={page === 'home' || page === 'projects'}
      />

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
