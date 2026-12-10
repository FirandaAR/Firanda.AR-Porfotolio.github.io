import { useState } from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Projects from './components/Projects'

export default function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-[#240606] text-[#B9C5B1] selection:bg-[#B9C5B1] selection:text-[#240606]'
          : 'bg-[#B9C5B1] text-[#590D0D] selection:bg-[#590D0D] selection:text-[#B9C5B1]'
      }`}
    >
      {/* Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Hero Section */}
      <section>
        <div
          className={`grid grid-cols-1 md:grid-cols-12 border-b ${borderClass}`}
        >
          <div
            className={`md:col-span-7 h-72 md:h-105 overflow-hidden border-b md:border-b-0 md:border-r ${borderClass}`}
          >
            <img
              src="https://unsplash.com"
              alt="Coding Workspace"
              className="w-full h-full object-cover contrast-110"
            />
          </div>

          <div className="md:col-span-5 h-72 md:h-105 overflow-hidden">
            <img
              src="https://unsplash.com"
              alt="Atmospheric Landscape"
              className="w-full h-full object-cover grayscale contrast-125"
            />
          </div>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-12 border-b ${borderClass}`}
        >
          <div
            className={`md:col-span-6 px-6 py-8 md:py-12 flex items-center border-b md:border-b-0 md:border-r ${borderClass}`}
          >
            <h1 className="text-7xl sm:text-8xl lg:text-[128px] font-black tracking-tighter leading-none lowercase">
              firanda.
            </h1>
          </div>

          <div
            className={`md:col-span-4 px-6 py-8 md:py-12 flex flex-col justify-end border-b md:border-b-0 md:border-r ${borderClass}`}
          >
            <ul className="text-xl sm:text-2xl font-medium leading-snug space-y-1">
              <li>Web Developer</li>
              <li>Thalibul Ilm</li>
              <li>Content Creator</li>
            </ul>
          </div>

          <div className="md:col-span-2 px-6 py-8 md:py-12 flex items-center justify-center">
            <svg
              viewBox="0 0 100 120"
              className="w-20 h-24 stroke-current fill-none"
              strokeWidth="2.5"
            >
              <path d="M30 95 C25 65, 30 30, 55 20 C75 12, 80 35, 60 45 C45 52, 35 55, 65 58 C80 60, 75 85, 50 92 C35 96, 20 85, 25 65" />
              <path
                d="M42 35 L42 90 M42 35 L72 35 M42 60 L64 60"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* About Section */}
      <About darkMode={darkMode} />

      {/* Selected Projects Section */}
      <Projects
        darkMode={darkMode}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Preview Pop-up Sementara saat klik LEARN MORE > */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div
            className={`max-w-lg w-full p-6 border ${borderClass} ${
              darkMode
                ? 'bg-[#240606] text-[#B9C5B1]'
                : 'bg-[#B9C5B1] text-[#590D0D]'
            }`}
          >
            <h3 className="text-2xl font-extrabold mb-2">
              {selectedProject.title}
            </h3>
            <p className="font-mono text-sm mb-4">
              {selectedProject.description}
            </p>
            <div className="space-y-2 mb-6">
              {selectedProject.details.map((item, i) => (
                <div
                  key={i}
                  className={`p-3 border ${borderClass} font-mono text-xs`}
                >
                  <strong>{item.label}:</strong> {item.info}
                </div>
              ))}
            </div>
            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 bg-[#590D0D] text-[#E4E8DF] font-mono text-xs uppercase tracking-widest cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
