import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { projectsData } from '../data/projects'
import ScrollReveal from '../components/ScrollReveal'

const categories = [
  'ALL',
  'DINIYYAH',
  'TAHFIDZ',
  'VIDEO',
  'LANGUAGE',
  'CONTENT CREATION',
  'PUBLIC SPEAKING',
  'IT',
  'WEB DEVELOPMENT',
  'REACT JS',
  'DATABASE',
  'SQL',
  'TAILWIND CSS',
  'LANDING PAGE',
]

function ProjectArtwork({ project, className = '', showLivePreview = false }) {
  if (showLivePreview && project.previewUrl) {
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
      alt={`${project.title} project preview`}
      loading="lazy"
      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${className}`}
    />
  )
}

function ProjectCard({ project, index }) {
  const content = (
    <>
      <div className="relative aspect-4/3 overflow-hidden border-b border-[var(--works-line)]">
        <ProjectArtwork project={project} />
        <span className="absolute left-4 top-4 bg-[var(--works-accent)] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--works-surface)]">
          PROJECT / {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap gap-2">
          {project.categories.map((category) => (
            <span
              key={category}
              className="border border-[var(--works-line)] px-2 py-1 font-mono text-[10px] uppercase tracking-wide"
            >
              {category}
            </span>
          ))}
        </div>
        <h3 className="mb-2 text-2xl font-extrabold tracking-tight text-[var(--works-accent)]">
          {project.title}
        </h3>
        <p className="mb-4 font-mono text-[10px] uppercase tracking-wide opacity-70">
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed opacity-85">
          {project.description}
        </p>
      </div>
    </>
  )

  return (
    <ScrollReveal
      as="article"
      delay={(index % 3) * 70}
      className="flex min-w-0 flex-col border-r border-b border-[var(--works-line)]"
    >
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--works-accent)]"
        >
          {content}
        </a>
      ) : project.collectionPath ? (
        <Link
          to={project.collectionPath}
          className="group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--works-accent)]"
        >
          {content}
        </Link>
      ) : (
        <div className="group flex h-full flex-col">{content}</div>
      )}
    </ScrollReveal>
  )
}

export default function AllProjectsPage({ darkMode }) {
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const featuredProject = projectsData.find(
    (project) => project.id === 'dapur-neo'
  )
  const themeStyle = darkMode
    ? {
        '--works-bg': '#240606',
        '--works-ink': '#B9C5B1',
        '--works-accent': '#B9C5B1',
        '--works-surface': '#240606',
        '--works-line': 'rgba(185, 197, 177, 0.25)',
      }
    : {
        '--works-bg': '#C5D3BE',
        '--works-ink': '#2B3528',
        '--works-accent': '#781A18',
        '--works-surface': '#C5D3BE',
        '--works-line': 'rgba(60, 74, 56, 0.25)',
      }

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return projectsData.filter((project) => {
      const matchesCategory =
        activeCategory === 'ALL' || project.categories.includes(activeCategory)
      const searchableContent = [
        project.title,
        project.subtitle,
        project.description,
        ...project.categories,
      ]
        .join(' ')
        .toLowerCase()
      const matchesSearch = !query || searchableContent.includes(query)

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <div
      style={themeStyle}
      className="bg-[var(--works-bg)] text-[var(--works-ink)]"
    >
      <ScrollReveal
        as="header"
        className="grid grid-cols-1 border-b border-[var(--works-line)] lg:grid-cols-[65%_35%]"
      >
        <div className="flex min-h-[22rem] flex-col justify-between border-b border-[var(--works-line)] px-6 py-8 sm:px-10 lg:min-h-[36rem] lg:border-b-0 lg:border-r lg:px-14 lg:py-12">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] sm:text-xs">
            <span>PORTFOLIO / SELECTED PROJECTS</span>
            <span>01 — 09</span>
          </div>
          <h1 className="text-[clamp(4rem,11vw,13rem)] font-extrabold lowercase leading-[0.78] tracking-[-0.04em] text-[var(--works-accent)]">
            projects.
          </h1>
          <p className="max-w-sm font-mono text-xs uppercase leading-relaxed tracking-wider opacity-75">
            A collection of projects across web, language, and creative practice.
          </p>
        </div>
        <div className="relative min-h-80 overflow-hidden sm:min-h-[28rem] lg:min-h-0">
          <img
            src="/images/firanda.jpeg"
            alt="Firanda portrait"
            className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-125"
          />
          <span className="absolute bottom-5 left-5 bg-[var(--works-bg)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
            FIRANDA / 2026
          </span>
        </div>
      </ScrollReveal>

      <section
        aria-labelledby="featured-heading"
        className="border-b border-[var(--works-line)]"
      >
        <div className="flex items-end justify-between border-b border-[var(--works-line)] px-6 py-6 sm:px-10 lg:px-14">
          <h2
            id="featured-heading"
            className="text-4xl font-extrabold lowercase tracking-[-0.04em] text-[var(--works-accent)] sm:text-5xl"
          >
            featured.
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-widest">
            01 / FEATURED PROJECT
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center border-b border-[var(--works-line)] p-6 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
            <div className="w-full">
              <div className="border border-[var(--works-line)] p-2 sm:p-3">
                <div className="flex items-center gap-2 border-b border-[var(--works-line)] px-2 py-2 font-mono text-[10px] uppercase tracking-wider">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 border border-current" />
                    <span className="h-2 w-2 border border-current" />
                    <span className="h-2 w-2 border border-current" />
                  </span>
                  <span className="ml-2">{featuredProject.title}</span>
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-white">
                  <ProjectArtwork
                    project={featuredProject}
                    showLivePreview
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="mx-auto h-3 w-[94%] border-x border-b border-[var(--works-line)]"
              />
              <div
                aria-hidden="true"
                className="mx-auto h-1.5 w-16 border-b border-[var(--works-line)]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div className="px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-14">
              <span className="mb-6 block font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">
                FEATURED PROJECT / 2026
              </span>
              <h3 className="mb-5 text-4xl font-extrabold tracking-[-0.04em] text-[var(--works-accent)] sm:text-5xl">
                {featuredProject.title}
              </h3>
              <p className="max-w-xl text-base leading-relaxed sm:text-lg">
                {featuredProject.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {featuredProject.categories.map((category) => (
                  <span
                    key={category}
                    className="border border-[var(--works-line)] px-3 py-2 font-mono text-[10px] uppercase tracking-wider"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
            {featuredProject.url && (
              <a
                href={featuredProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-t border-[var(--works-line)] px-6 py-5 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-150 hover:bg-[var(--works-accent)] hover:text-[var(--works-surface)] focus-visible:bg-[var(--works-accent)] focus-visible:text-[var(--works-surface)] sm:px-10 lg:px-14"
              >
                <span>LEARN MORE</span>
                <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">
                  &gt;
                </span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="rest-heading">
        <div className="px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="rest-heading"
              className="text-4xl font-extrabold lowercase tracking-[-0.04em] text-[var(--works-accent)] sm:text-5xl"
            >
              all projects.
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-widest">
              {String(filteredProjects.length).padStart(2, '0')} PROJECTS
            </span>
          </div>
        </div>

        <div className="sticky top-14 z-30 border-y border-[var(--works-line)] bg-[var(--works-bg)]">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(16rem,0.65fr)_1.35fr]">
            <div className="flex min-h-14 items-center gap-3 border-b border-[var(--works-line)] px-5 sm:px-8 lg:border-b-0 lg:border-r">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 fill-none stroke-current"
                strokeWidth="1.5"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
              <label className="sr-only" htmlFor="projects-search">
                Search projects
              </label>
              <input
                id="projects-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="SEARCH PROJECTS"
                className="min-w-0 flex-1 bg-transparent py-4 font-mono text-[11px] uppercase tracking-wider outline-none placeholder:text-[var(--works-ink)]/60"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="shrink-0 font-mono text-[10px] uppercase tracking-wider transition-colors hover:text-[var(--works-accent)] focus-visible:outline focus-visible:outline-1"
                >
                  × CLEAR
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 px-4 py-3 sm:px-6">
              {categories.map((category) => {
                const isActive = category === activeCategory

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`border border-[var(--works-line)] px-2.5 py-2 font-mono text-[11px] uppercase tracking-wide transition-colors duration-150 hover:bg-[var(--works-accent)] hover:text-[var(--works-surface)] focus-visible:bg-[var(--works-accent)] focus-visible:text-[var(--works-surface)] sm:px-3 ${
                      isActive
                        ? 'bg-[var(--works-accent)] text-[var(--works-surface)]'
                        : ''
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {filteredProjects.length} projects shown
        </p>
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 border-l border-[var(--works-line)] sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={`${project.id}-${activeCategory}-${searchQuery}`}
                project={project}
                index={projectsData.indexOf(project)}
              />
            ))}
          </div>
        ) : (
          <p className="border-b border-[var(--works-line)] px-6 py-16 text-center font-mono text-sm uppercase tracking-wider opacity-70">
            No projects found. Try another search or category.
          </p>
        )}
      </section>
    </div>
  )
}
