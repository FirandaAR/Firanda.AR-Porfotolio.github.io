import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import About from '../components/About'
import Services from '../components/Services'
import Projects from '../components/Projects'
import Certificates from '../components/Certificates'
import RollingText from '../components/RollingText'

export default function HomePage({ darkMode, isRevealed }) {
  const [selectedProject, setSelectedProject] = useState(null)
  const navigate = useNavigate()
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'

  return (
    <>
      <section
        id="home"
        data-revealed={isRevealed}
        className="w-full scroll-mt-14 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col"
      >
        <div
          className={`grid grid-cols-1 border-b md:h-[48svh] md:flex-none md:grid-cols-12 ${borderClass}`}
        >
          <div
            className={`h-64 overflow-hidden border-b sm:h-80 md:col-span-7 md:h-full md:border-b-0 md:border-r ${borderClass}`}
          >
            <video
              src="/images/Aesthetic.mp4"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Aesthetic video"
              className="w-full h-full object-cover object-[center_38%] contrast-110 grayscale-[15%] transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div
            className="h-64 overflow-hidden sm:h-80 md:col-span-5 md:h-full"
          >
            <img
              src="/images/heropic.jpg"
              alt="Portfolio hero image"
              className="hero-photo-secondary w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        <div
          className={`grid min-h-64 grid-cols-1 border-b md:flex-1 md:grid-cols-12 ${borderClass}`}
        >
          <div
            className={`md:col-span-6 px-6 py-10 md:py-12 flex flex-col justify-center border-b md:border-b-0 md:border-r ${borderClass}`}
          >
            <span className="hero-enter-label mb-4 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em]">
              PORTFOLIO / 2026
            </span>
            <h1 className="hero-title-mask text-[clamp(4rem,11vw,9rem)] font-black tracking-[-0.09em] leading-[0.78] lowercase">
              <span className="hero-title-text">firanda.</span>
            </h1>
          </div>

          <div
            className={`md:col-span-4 px-6 py-10 md:py-12 flex flex-col justify-center border-b md:border-b-0 md:border-r ${borderClass}`}
          >
            <p
              className="hero-stagger mb-5 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70"
              style={{ '--hero-delay': '300ms' }}
            >
              Based in Java, Indonesia
            </p>
            <ul className="space-y-1 text-xl font-medium leading-snug sm:text-2xl">
              <li className="hero-stagger" style={{ '--hero-delay': '380ms' }}>
                Web Developer
              </li>
              <li className="hero-stagger" style={{ '--hero-delay': '460ms' }}>
                Thalibul Ilm
              </li>
              <li className="hero-stagger" style={{ '--hero-delay': '540ms' }}>
                Content Creator
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 px-6 py-8 md:py-12 flex items-center justify-center">
            <svg
              viewBox="0 0 100 120"
              role="img"
              aria-label="Firanda monogram"
              className="hero-monogram h-20 w-16 stroke-current fill-none md:h-24 md:w-20"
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

      <About darkMode={darkMode} />
      <Services darkMode={darkMode} />
      <Projects
        darkMode={darkMode}
        onSelectProject={(project) => {
          if (project.collectionPath) {
            navigate(project.collectionPath)
            return
          }

          setSelectedProject(project)
        }}
      />
      <Certificates darkMode={darkMode} />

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
            {selectedProject.url && (
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="roll-button roll-button--filled mb-6 inline-flex items-center gap-2 bg-[#590D0D] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#E4E8DF]"
              >
                <RollingText>
                  {selectedProject.categories.includes('VIDEO')
                    ? 'OPEN VIDEO'
                    : selectedProject.categories.includes('WEB DEVELOPMENT')
                      ? 'OPEN WEBSITE'
                      : 'OPEN PROJECT'}
                </RollingText>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <button
              onClick={() => setSelectedProject(null)}
              className="roll-button roll-button--filled px-4 py-2 bg-[#590D0D] text-[#E4E8DF] font-mono text-xs uppercase tracking-widest cursor-pointer"
            >
              <RollingText>CLOSE</RollingText>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
