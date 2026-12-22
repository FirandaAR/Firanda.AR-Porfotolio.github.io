import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  useLocation,
  useNavigate,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
import Preloader from './components/Preloader'
import TransitionLoader from './components/TransitionLoader'
import AboutPage from './pages/AboutPage'
import AllProjectsPage from './pages/AllProjectsPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ProjectCollectionPage from './pages/ProjectCollectionPage'

const SCROLL_POSITION_KEY = 'firanda-scroll-position'
const TOP_OF_HOME_THRESHOLD = 80

function getSavedScrollPosition(pathname) {
  const savedPosition = window.sessionStorage.getItem(SCROLL_POSITION_KEY)
  if (!savedPosition) return 0

  const [savedPath, savedY] = savedPosition.split('|')
  const scrollY = Number(savedY)

  return savedPath === pathname && Number.isFinite(scrollY) ? scrollY : 0
}

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const routePath = pathname.replace(/\/+$/, '') || '/'
  const [savedInitialScrollY] = useState(() =>
    getSavedScrollPosition(routePath)
  )
  const [initialLoaderMode] = useState(() => {
    const isHome = routePath === '/' || routePath === '/index.html'
    const initialScrollY = Math.max(window.scrollY, savedInitialScrollY)

    return isHome && initialScrollY <= TOP_OF_HOME_THRESHOLD ? 'home' : 'text'
  })
  const [darkMode, setDarkMode] = useState(false)
  const [preloaderVisible, setPreloaderVisible] = useState(
    initialLoaderMode === 'home'
  )
  const [transitionLoaderVisible, setTransitionLoaderVisible] = useState(
    initialLoaderMode === 'text'
  )
  const [heroRevealed, setHeroRevealed] = useState(
    initialLoaderMode !== 'home'
  )
  const [themeWipeTarget, setThemeWipeTarget] = useState(null)
  const [themeWipeOrigin, setThemeWipeOrigin] = useState(null)
  const [themeSnap, setThemeSnap] = useState(false)
  const themeSnapTimeout = useRef(null)
  const previousRoutePath = useRef(routePath)
  const homeLoaderRequested = useRef(false)

  useEffect(() => {
    return () => window.clearTimeout(themeSnapTimeout.current)
  }, [])

  useLayoutEffect(() => {
    if (
      savedInitialScrollY > 0 &&
      Math.abs(window.scrollY - savedInitialScrollY) > 1
    ) {
      window.scrollTo(0, savedInitialScrollY)
    }

    window.sessionStorage.removeItem(SCROLL_POSITION_KEY)
  }, [savedInitialScrollY])

  useEffect(() => {
    const saveScrollPosition = () => {
      window.sessionStorage.setItem(
        SCROLL_POSITION_KEY,
        `${routePath}|${window.scrollY}`
      )
    }

    window.addEventListener('pagehide', saveScrollPosition)
    return () => window.removeEventListener('pagehide', saveScrollPosition)
  }, [routePath])

  const toggleTheme = (event) => {
    if (themeWipeTarget !== null) return

    const bounds = event.currentTarget.getBoundingClientRect()
    setThemeWipeOrigin({
      x: bounds.left + bounds.width / 2,
      y: bounds.top + bounds.height / 2,
      radius: Math.ceil(Math.hypot(window.innerWidth, window.innerHeight) + 16),
    })
    setThemeWipeTarget(!darkMode)
  }

  const finishThemeWipe = (event) => {
    if (
      themeWipeTarget === null ||
      event.target !== event.currentTarget ||
      event.animationName !== 'theme-wipe-reveal'
    ) {
      return
    }

    setThemeSnap(true)
    setDarkMode(themeWipeTarget)
    setThemeWipeTarget(null)
    window.clearTimeout(themeSnapTimeout.current)
    themeSnapTimeout.current = window.setTimeout(() => setThemeSnap(false), 50)
  }

  const replayPreloader = () => {
    homeLoaderRequested.current = routePath !== '/'
    navigate('/')
    window.scrollTo({ top: 0, behavior: 'instant' })
    setHeroRevealed(false)
    setTransitionLoaderVisible(false)
    setPreloaderVisible(true)
  }

  const finishPreloader = () => {
    setPreloaderVisible(false)
    setHeroRevealed(true)
  }

  useLayoutEffect(() => {
    if (previousRoutePath.current === routePath) return

    previousRoutePath.current = routePath
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })

    if (homeLoaderRequested.current) {
      homeLoaderRequested.current = false
      return
    }

    setPreloaderVisible(false)
    setHeroRevealed(true)
    setTransitionLoaderVisible(true)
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
      <Navbar
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        isRevealed={heroRevealed}
        onLogoClick={replayPreloader}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage darkMode={darkMode} isRevealed={heroRevealed} />
            }
          />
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
          style={{
            '--theme-origin-x': `${themeWipeOrigin.x}px`,
            '--theme-origin-y': `${themeWipeOrigin.y}px`,
            '--theme-wipe-radius': `${themeWipeOrigin.radius}px`,
          }}
          onAnimationEnd={finishThemeWipe}
        />
      )}

      {preloaderVisible && <Preloader onComplete={finishPreloader} />}
      {transitionLoaderVisible && (
        <TransitionLoader
          key={routePath}
          onComplete={() => setTransitionLoaderVisible(false)}
        />
      )}
    </div>
  )
}
