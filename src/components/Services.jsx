import ScrollReveal from './ScrollReveal'

const services = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'Building websites and web experiences that turn ideas into useful digital products.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Creating clear visual concepts and interface designs with Canva and Figma.',
  },
  {
    number: '03',
    title: 'Collaboration',
    description:
      'Working together on thoughtful projects, sharing ideas, and learning along the way.',
  },
]

export default function Services({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'

  return (
    <section id="services" className={`border-b ${borderClass}`}>
      <div className={`px-6 pt-16 pb-10 border-b ${borderClass}`}>
        <span className="block text-xs font-mono uppercase tracking-widest mb-2">
          WHAT I OFFER
        </span>
        <h2 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none lowercase">
          my services.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {services.map((service, index) => (
          <ScrollReveal
            as="article"
            key={service.number}
            delay={index * 90}
            className={`group min-h-72 p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 ${borderClass} ${
              index < services.length - 1 ? 'md:border-r' : ''
            } ${index === services.length - 1 ? 'border-b-0' : ''}`}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs tracking-widest opacity-70">
                SERVICE / {service.number}
              </span>
              <span className="text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </div>

            <div>
              <h3 className="mb-4 text-3xl sm:text-4xl font-extrabold tracking-tight">
                {service.title}
              </h3>
              <p className="max-w-md font-mono text-sm leading-relaxed opacity-80">
                {service.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
