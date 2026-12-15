import { projectsData } from '../data/projects'

export default function AllProjectsPage({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'

  return (
    <>
      <header className={`border-b px-6 pb-10 pt-16 ${borderClass}`}>
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest">
          PORTFOLIO / SELECTED WORK
        </span>
        <h1 className="text-6xl font-extrabold lowercase leading-none tracking-tighter sm:text-7xl lg:text-8xl">
          all projects.
        </h1>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project, index) => (
          <article
            key={project.id}
            className={`group flex flex-col border-b sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r ${borderClass}`}
          >
            <div className={`relative h-60 overflow-hidden border-b ${borderClass}`}>
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 bg-[#590D0D] px-2.5 py-1 font-mono text-xs text-[#E4E8DF]">
                PROJECT / {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap gap-2">
                {project.categories.map((category) => (
                  <span
                    key={category}
                    className={`border px-2 py-1 font-mono text-[10px] tracking-wide ${borderClass}`}
                  >
                    {category}
                  </span>
                ))}
              </div>
              <h2 className="mb-1 text-2xl font-extrabold tracking-tight">
                {project.title}
              </h2>
              <p className="mb-4 font-mono text-xs uppercase tracking-wide opacity-65">
                {project.subtitle}
              </p>
              <p className="font-mono text-sm leading-relaxed opacity-80">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
