import { useEffect, useRef, useState } from 'react'

const toolkit = [
  {
    number: '01',
    title: 'build',
    items: [
    'html',
    'css',
    'javascript',
    'react.js',
    'tailwind css',
    'bootstrap',
    'sql',
    'django',
    'git',
    'github',
    ],
  },
  {
    number: '02',
    title: 'design',
    items: [
    'canva',
    'figma',
    'photoshop',
    ],
  },
  {
    number: '03',
    title: 'collaboration',
    items: [
      'sponsored content',
      'product review & unboxing',
      'brand ambassador',
      'event coverage',
      'creator collaboration',
    ],
  },
]

function Reveal({ as: Element = 'div', children, className = '', ...props }) {
  const elementRef = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      const frame = window.requestAnimationFrame(() => setRevealed(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.unobserve(element)
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Element
      ref={elementRef}
      data-revealed={revealed}
      className={`about-reveal ${className}`}
      {...props}
    >
      {children}
    </Element>
  )
}

function ScrollColorHeading({ darkMode }) {
  const [colored, setColored] = useState(false)
  const words = ['Your', 'friendly', 'neighbourhood', 'developer.']

  useEffect(() => {
    const updateColor = () => setColored(window.scrollY > 120)
    window.addEventListener('scroll', updateColor, { passive: true })
    return () => window.removeEventListener('scroll', updateColor)
  }, [])

  return (
    <h2
      id="bio-heading"
      aria-label="Your friendly neighbourhood developer."
      data-colored={colored}
      style={{
        '--heading-muted-color': darkMode ? '#4A1515' : '#8E9B87',
        '--heading-active-color': darkMode ? '#B9C5B1' : '#590D0D',
      }}
      className="scroll-color-heading text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
    >
      {words.map((word, index) => (
        <span
          key={word}
          aria-hidden="true"
          style={{ '--word-index': index }}
          className="scroll-color-heading__word"
        >
          {word}
        </span>
      ))}
    </h2>
  )
}

export default function AboutPage({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]/70' : 'border-[#8E9B87]/70'
  const copyClass = darkMode ? 'text-[#B9C5B1]' : 'text-[#2B3528]'
  const tagClass = darkMode
    ? 'border-[#B9C5B1]/40 text-[#B9C5B1] hover:border-[#590D0D] hover:bg-[#590D0D] hover:text-[#B9C5B1]'
    : 'border-[#8E9B87]/70 text-[#2B3528] hover:border-[#590D0D] hover:bg-[#590D0D] hover:text-[#B9C5B1]'

  return (
    <>
      <section
        aria-label="About hero"
        className={`relative grid grid-cols-1 overflow-hidden border-b lg:grid-cols-12 ${borderClass}`}
      >
        <div
          className={`relative z-10 flex min-h-1 flex-col justify-center px-5 sm:px-8 lg:col-span-8 lg:min-h-0 lg:border-r lg:px-10 ${borderClass}`}
        >
          <span className="absolute left-5 top-[24%] font-mono text-xs font-bold uppercase tracking-[0.24em] sm:left-8 lg:left-10">
            THE
          </span>
          <h1
            className={`relative z-10 mt-10 w-max max-w-none text-[clamp(3.5rem,16vw,17rem)] font-black lowercase leading-[0.72] tracking-[-0.095em] ${
              darkMode ? 'text-[#B9C5B1]' : 'text-[#590D0D]'
            }`}
          >
            developer.
          </h1>
        </div>
        <div className="h-72 overflow-hidden sm:h-96 lg:col-span-4 lg:aspect-square lg:h-auto">
          <img
            src="/images/heropic.jpg"
            alt="Firanda sitting"
            className="h-full w-full object-cover object-[center_45%]"
          />
        </div>
      </section>

      <section
        aria-labelledby="about-heading"
        className={`grid grid-cols-1 border-b lg:grid-cols-12 ${borderClass}`}
      >
        <aside
          className={`px-6 py-10 sm:px-8 sm:py-12 lg:col-span-5 lg:flex lg:h-[calc(100svh-8rem)] lg:flex-col lg:border-r lg:px-10 lg:py-12 ${borderClass} lg:sticky lg:top-26 lg:self-start`}
        >
          <Reveal
            as="p"
            className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
          >
            HI, I&apos;M FIRANDA!
          </Reveal>
          <Reveal
            as="h2"
            id="about-heading"
            className={`mb-7 text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl ${darkMode ? 'text-[#B9C5B1]' : 'text-[#590D0D]'}`}
          >
            This is me.
          </Reveal>
          <Reveal className="about-image-reveal overflow-hidden lg:min-h-0 lg:flex-1">
            <img
              src="/images/gw.jpg"
              alt="Firanda"
              className="aspect-4/5 w-full max-w-104 object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02] lg:h-full lg:aspect-auto"
            />
          </Reveal>
          <Reveal
            as="p"
            className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70"
          >
            STUDIO, 2026
          </Reveal>
        </aside>

        <div className="lg:col-span-7">
          <div
            className={`flex min-h-64 items-center border-b px-6 py-10 sm:px-8 sm:py-12 lg:min-h-76 lg:px-12 lg:py-14 ${borderClass}`}
          >
            <ScrollColorHeading darkMode={darkMode} />
          </div>
          <section className="px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div
              className={`max-w-[62ch] space-y-5 text-base leading-[1.65] sm:text-[17px] ${copyClass}`}
            >
              <Reveal as="p">
                I&apos;m Firanda Abdur Rozzaq, a web developer and student based
                in Java, Indonesia. I study at SMAIT HSI Boarding School, where
                I&apos;m always learning through classes, personal experiments,
                and creative projects.
              </Reveal>
              <Reveal as="p">
                I enjoy turning ideas into useful websites, exploring design,
                and creating content in Arabic and English. Every project is a
                chance to stay curious, learn something new, and make the next
                thing a little better.
              </Reveal>
            </div>
            <a
              href="mailto:abdurrozzaq47@gmail.com"
              className={`mt-8 inline-flex rounded-none border px-6 py-3 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-200 ease-out ${
                darkMode
                  ? 'border-[#B9C5B1] text-[#B9C5B1] hover:border-[#590D0D] hover:bg-[#590D0D] hover:text-[#B9C5B1]'
                  : 'border-[#2B3528] text-[#2B3528] hover:border-[#590D0D] hover:bg-[#590D0D] hover:text-[#B9C5B1]'
              }`}
            >
              GET IN TOUCH
            </a>
          </section>

          <Reveal
            as="section"
            aria-labelledby="toolkit-heading"
            className={`about-toolkit border-t px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 ${borderClass}`}
          >
            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 sm:text-xs">
              WHAT I WORK IN
            </p>
            <h2
              id="toolkit-heading"
              className={`mb-8 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl ${darkMode ? 'text-[#B9C5B1]' : 'text-[#590D0D]'}`}
            >
              Toolkit
            </h2>
            <div className="space-y-8">
              {toolkit.map(({ number, title, items }, groupIndex) => {
                const firstTagIndex = toolkit
                  .slice(0, groupIndex)
                  .reduce((count, group) => count + group.items.length, 0)

                return (
                  <div key={number}>
                    <h3 className="mb-4 flex items-center gap-3 text-xl font-bold sm:text-2xl">
                      <span className="font-mono text-base">{number}</span>
                      <span className="opacity-50">—</span>
                      <span>{title}</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item, index) => (
                        <span
                          key={item}
                          style={{ '--tag-index': firstTagIndex + index }}
                          className={`about-tag cursor-default rounded-none border px-3 py-1.5 font-mono text-[13px] lowercase transition-colors duration-150 ease-out ${tagClass}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
