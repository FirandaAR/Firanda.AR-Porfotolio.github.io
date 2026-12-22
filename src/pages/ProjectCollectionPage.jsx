import { Link, Navigate, useParams } from 'react-router-dom'
import { projectsData } from '../data/projects'
import ScrollReveal from '../components/ScrollReveal'

export default function ProjectCollectionPage({ darkMode }) {
  const { projectId } = useParams()
  const project = projectsData.find(
    (item) => item.id === projectId && item.videos
  )

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const themeStyle = darkMode
    ? {
        '--collection-bg': '#240606',
        '--collection-ink': '#B9C5B1',
        '--collection-accent': '#B9C5B1',
        '--collection-surface': '#240606',
        '--collection-line': 'rgba(185, 197, 177, 0.25)',
      }
    : {
        '--collection-bg': '#C5D3BE',
        '--collection-ink': '#2B3528',
        '--collection-accent': '#781A18',
        '--collection-surface': '#C5D3BE',
        '--collection-line': 'rgba(60, 74, 56, 0.25)',
      }

  return (
    <div
      style={themeStyle}
      className="bg-[var(--collection-bg)] text-[var(--collection-ink)]"
    >
      <header className="grid grid-cols-1 border-b border-[var(--collection-line)] lg:grid-cols-[65%_35%]">
        <div className="flex min-h-[22rem] flex-col justify-between border-b border-[var(--collection-line)] px-6 py-8 sm:px-10 lg:min-h-[36rem] lg:border-b-0 lg:border-r lg:px-14 lg:py-12">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] sm:text-xs">
            <span>PORTFOLIO / PROJECT COLLECTION</span>
            <span>{String(project.videos.length).padStart(2, '0')} VIDEOS</span>
          </div>
          <h1 className="text-[clamp(4rem,11vw,13rem)] font-extrabold lowercase leading-[0.78] tracking-[-0.04em] text-[var(--collection-accent)]">
            {project.title.toLowerCase()}.
          </h1>
          <p className="max-w-xl font-mono text-xs uppercase leading-relaxed tracking-wider opacity-75">
            {project.description}
          </p>
        </div>
        <div className="relative min-h-80 overflow-hidden sm:min-h-[28rem] lg:min-h-0">
          <img
            src={project.image}
            alt={`${project.title} artwork`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute bottom-5 left-5 bg-[var(--collection-bg)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
            {project.subtitle}
          </span>
        </div>
      </header>

      <section aria-labelledby="collection-heading">
        <div className="flex items-end justify-between gap-4 border-b border-[var(--collection-line)] px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
          <div>
            <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">
              {project.categories.join(' / ')}
            </span>
            <h2
              id="collection-heading"
              className="text-4xl font-extrabold lowercase tracking-[-0.04em] text-[var(--collection-accent)] sm:text-5xl"
            >
              video projects.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 border-l border-[var(--collection-line)] sm:grid-cols-2 lg:grid-cols-3">
          {project.videos.map((video, index) => (
            <ScrollReveal
              as="article"
              key={video.href}
              delay={(index % 3) * 80}
              className="flex min-w-0 flex-col border-r border-b border-[var(--collection-line)]"
            >
              <a
                href={video.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--collection-accent)]"
              >
                <div className="relative flex aspect-[4/3] items-end overflow-hidden border-b border-[var(--collection-line)] bg-[var(--collection-accent)] p-5 text-[var(--collection-surface)] sm:p-6">
                  <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--collection-bg)] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--collection-ink)]">
                    VIDEO / {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="relative font-mono text-xs uppercase tracking-[0.18em]">
                    {video.platform}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="mb-5 text-2xl font-extrabold tracking-tight text-[var(--collection-accent)]">
                    {video.title}
                  </h3>
                  <span className="mt-auto flex items-center justify-between border-t border-[var(--collection-line)] pt-4 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span>OPEN VIDEO</span>
                    <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <div className="flex justify-end border-b border-[var(--collection-line)] px-6 py-6 sm:px-10 lg:px-14">
          <Link
            to="/projects"
            className="roll-button border border-[var(--collection-line)] px-4 py-3 font-mono text-[10px] uppercase tracking-wider transition-colors hover:bg-[var(--collection-accent)] hover:text-[var(--collection-surface)] focus-visible:outline focus-visible:outline-2"
          >
            ← BACK TO ALL PROJECTS
          </Link>
        </div>
      </section>
    </div>
  )
}
