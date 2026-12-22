import { useState } from 'react'
import { projectsData } from '../data/projects'
import RollingText from './RollingText'
import ScrollReveal from './ScrollReveal'

function ProjectPreview({ project, className }) {
  if (project.previewUrl) {
    return (
      <iframe
        src={project.previewUrl}
        title={`${project.title} live preview`}
        loading="lazy"
        tabIndex="-1"
        className={`h-full w-full border-0 ${className}`}
      />
    )
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      loading="lazy"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}

export default function Projects({ darkMode, onSelectProject }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
  const selectedProjects = projectsData.filter(
    (project) => project.id !== 'dapur-neo'
  )

  const currentProject = selectedProjects[activeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? selectedProjects.length - 1 : prev - 1
    )
  }

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === selectedProjects.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <section id="projects" className={`border-b ${borderClass}`}>
      {/* Header Judul "SELECTED projects." */}
      <ScrollReveal
        className={`px-6 pt-16 pb-10 border-b ${borderClass}`}
        variant="left"
      >
        <span className="block text-xs font-mono uppercase tracking-widest mb-2">
          SELECTED
        </span>
        <h2 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none lowercase">
          projects.
        </h2>
      </ScrollReveal>

      {/* Grid Utama 3 Kolom (Thumbnail Kiri | Kartu Marun Tengah | Potret Kanan) */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 border-b ${borderClass}`}
      >
        {/* Kolom Kiri (2 Kolom): Daftar Thumbnail Proyek */}
        <div
          className={`lg:col-span-2 p-4 flex lg:flex-col gap-3 overflow-x-auto border-b lg:border-b-0 lg:border-r ${borderClass}`}
        >
          {selectedProjects.map((project, idx) => (
            <button
              key={project.id}
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 w-24 h-20 lg:w-full lg:h-24 overflow-hidden border-2 transition-all cursor-pointer ${
                idx === activeIndex
                  ? darkMode
                    ? 'border-[#B9C5B1] opacity-100 scale-[1.02]'
                    : 'border-[#590D0D] opacity-100 scale-[1.02]'
                  : 'border-transparent opacity-45 hover:opacity-80'
              }`}
            >
              <ProjectPreview
                project={project}
                className="pointer-events-none"
              />
            </button>
          ))}
        </div>

        {/* Kolom Tengah (6 Kolom): Kartu Detail Marun + Gambar + Navigasi Panah */}
        <ScrollReveal
          as="div"
          delay={100}
          className={`lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r ${borderClass}`}
        >
          {/* Blok Atas Berwarna Merah Marun (Persis Mijobello) */}
          <div className="bg-[#590D0D] text-[#E4E8DF] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {currentProject.title}
              </h3>
              <span className="font-mono text-xs uppercase tracking-wider opacity-80">
                {currentProject.subtitle}
              </span>
            </div>

            {/* Tag Kategori */}
            <div className="flex flex-wrap gap-2 mb-6">
              {currentProject.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider border border-[#E4E8DF]/40 bg-[#420808]"
                >
                  {cat}
                </span>
              ))}
            </div>

            {/* Tombol LEARN MORE > */}
            <div className="flex justify-end">
              <button
                onClick={() => onSelectProject(currentProject)}
                className="roll-button roll-button--filled inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest cursor-pointer"
              >
                <RollingText>LEARN MORE</RollingText>
                <span>&gt;</span>
              </button>
            </div>
          </div>

          {/* Gambar Utama Proyek */}
          <div className="h-72 sm:h-96 overflow-hidden bg-neutral-900">
            <ProjectPreview
              project={currentProject}
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Baris Tombol Navigasi Panah Kiri & Kanan (← | →) */}
          <div className={`grid grid-cols-2 border-t ${borderClass}`}>
            <button
              onClick={handlePrev}
              aria-label="Previous Project"
              className={`roll-button py-5 flex items-center justify-center text-xl font-mono border-r ${borderClass} transition-colors cursor-pointer ${
                darkMode
                  ? 'hover:bg-[#B9C5B1] hover:text-[#240606]'
                  : 'hover:bg-[#590D0D] hover:text-[#E4E8DF]'
              }`}
            >
              <RollingText>←</RollingText>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Project"
              className={`roll-button py-5 flex items-center justify-center text-xl font-mono transition-colors cursor-pointer ${
                darkMode
                  ? 'hover:bg-[#B9C5B1] hover:text-[#240606]'
                  : 'hover:bg-[#590D0D] hover:text-[#E4E8DF]'
              }`}
            >
              <RollingText direction="down">→</RollingText>
            </button>
          </div>
        </ScrollReveal>

        {/* Kolom Kanan (4 Kolom): Foto Potret Samping */}
        <div className="lg:col-span-4 relative min-h-96 overflow-hidden flex items-end justify-center">
          <img
            src="/images/firanda.jpeg"
            alt="Firanda Portrait"
            className="w-full h-full object-cover grayscale contrast-125"
          />
        </div>
      </div>

      {/* Marquee Ticker Bawah: VIEW ALL PROJECTS / */}
      <div className="overflow-hidden py-3 font-mono text-xs uppercase tracking-widest">
        <div className="animate-marquee whitespace-nowrap">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="mx-4">
              VIEW ALL PROJECTS /
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
