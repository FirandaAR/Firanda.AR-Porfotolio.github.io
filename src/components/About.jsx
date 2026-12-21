import { Link } from 'react-router-dom'
import RollingText from './RollingText'

export default function About({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'

  return (
    <section id="about" className={`border-b ${borderClass}`}>
      <div className={`border-b px-6 py-12 sm:px-8 sm:py-16 ${borderClass}`}>
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest">
          THE
        </span>
        <h2 className="text-6xl font-extrabold lowercase leading-none tracking-tighter sm:text-7xl lg:text-8xl">
          developer.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div
          className={`flex flex-col justify-between gap-10 border-b px-6 py-10 sm:px-8 sm:py-12 md:col-span-5 md:border-b-0 md:border-r lg:px-12 ${borderClass}`}
        >
          <div className="max-w-2xl space-y-5 font-mono text-sm leading-relaxed sm:text-base lg:text-lg">
            <p>
              I&apos;m a 16-year-old web developer based in Java, Indonesia.
              Currently studying at SMAIT HSI Boarding School, I&apos;m someone
              who loves trying new things—whether that&apos;s building websites,
              cooking, doing calisthenics, playing games, or diving into a good
              book.
            </p>
            <p>
              Above all, I strive to keep learning, stay curious, and become a
              better person every single day.
            </p>
          </div>

          <Link
            to="/projects"
            className={`roll-button inline-block w-fit self-start border px-5 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors ${
              darkMode
                ? 'border-[#B9C5B1] hover:bg-[#B9C5B1] hover:text-[#240606]'
                : 'border-[#590D0D] hover:bg-[#590D0D] hover:text-[#B9C5B1]'
            }`}
          >
            <RollingText>LEARN MORE</RollingText>
          </Link>
        </div>

        <div className="min-h-80 overflow-hidden md:col-span-7 md:min-h-144">
          <img
            src="/images/gw.jpg"
            alt="Firanda Portrait"
            className="h-full w-full object-cover object-center contrast-110"
          />
        </div>
      </div>
    </section>
  )
}
