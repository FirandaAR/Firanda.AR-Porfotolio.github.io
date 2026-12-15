import { Link } from 'react-router-dom'
import RollingText from './RollingText'

export default function Contact({ darkMode, showContactSection = true }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
  const accentClass = darkMode
    ? 'bg-[#B9C5B1] text-[#240606]'
    : 'bg-[#590D0D] text-[#E4E8DF]'
  const footerClass = darkMode
    ? 'bg-[#B9C5B1] text-[#590D0D]'
    : 'bg-[#590D0D] text-[#B9C5B1]'
  return (
    <>
      {showContactSection && (
        <section id="contact" className={`grid grid-cols-1 md:grid-cols-12 border-b ${borderClass}`}>
          <div className={`md:col-span-8 px-6 py-14 sm:py-20 border-b md:border-b-0 md:border-r ${borderClass}`}>
            <span className="mb-5 block font-mono text-xs uppercase tracking-widest">
              HAVE A PROJECT IN MIND?
            </span>
            <h2 className="mb-8 text-6xl font-extrabold lowercase leading-[0.9] tracking-tighter sm:text-7xl lg:text-8xl">
              want to
              <br />
              chat?
            </h2>
            <a
              href="mailto:abdurrozzaq47@gmail.com"
              className={`roll-button roll-button--filled inline-flex items-center gap-4 px-5 py-3 font-mono text-xs uppercase tracking-widest ${accentClass}`}
            >
              <RollingText>LET&apos;S TALK</RollingText>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col justify-between">
            <p className="p-6 font-mono text-sm leading-relaxed opacity-80">
              Have an idea, a question, or just want to say hello? My inbox is
              always open.
            </p>
            <div className={`border-t ${borderClass}`}>
              <a
                href="mailto:abdurrozzaq47@gmail.com"
                className={`roll-button flex items-center justify-between gap-4 p-6 font-mono text-sm transition-colors ${
                  darkMode
                    ? 'hover:bg-[#B9C5B1] hover:text-[#240606]'
                    : 'hover:bg-[#590D0D] hover:text-[#E4E8DF]'
                }`}
              >
                <span className="break-all">
                  <RollingText>abdurrozzaq47@gmail.com</RollingText>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      )}

      <footer className={footerClass}>
        <nav className="grid grid-cols-3 border-b border-current/20">
          <Link
            to="/about.html"
            className="roll-button roll-button--filled flex min-h-24 items-center justify-center border-r border-current/20 text-xs font-mono uppercase tracking-widest sm:text-base"
          >
            <RollingText>About</RollingText>
          </Link>
          <Link
            to="/projects.html"
            className="roll-button roll-button--filled flex min-h-24 items-center justify-center border-r border-current/20 text-xs font-mono uppercase tracking-widest sm:text-base"
          >
            <RollingText direction="down">Projects</RollingText>
          </Link>
          <Link
            to="/contact.html"
            className="roll-button roll-button--filled flex min-h-24 items-center justify-center text-xs font-mono uppercase tracking-widest sm:text-base"
          >
            <RollingText>Contact</RollingText>
          </Link>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-[8%_52%_40%]">
          <div className="hidden border-r border-current/20 md:block" />
          <div className="flex min-h-64 flex-col justify-between border-b border-current/20 p-6 sm:p-8 md:border-b-0 md:border-r md:p-10">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest opacity-65">
              Elsewhere
            </h2>
            <div className="flex flex-col items-start gap-1 text-xl uppercase leading-tight sm:text-2xl">
              <a
                href="https://github.com/FirandaAR"
                target="_blank"
                rel="noreferrer"
                className="roll-button roll-button--filled inline-block"
              >
                <RollingText>GitHub</RollingText>{' '}
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://www.instagram.com/firnotbad_/"
                target="_blank"
                rel="noreferrer"
                className="roll-button roll-button--filled inline-block"
              >
                <RollingText direction="down">Instagram</RollingText>{' '}
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://www.youtube.com/@MPLIndonesia"
                target="_blank"
                rel="noreferrer"
                className="roll-button roll-button--filled inline-block"
              >
                <RollingText>YouTube</RollingText>{' '}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="flex min-h-64 flex-col justify-between p-6 sm:p-8 md:p-10">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest opacity-65">
              Colophon
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-70">
              © {new Date().getFullYear()} Firanda Abdur Rozzaq. All rights
              reserved.
            </p>
          </div>
        </div>

        <Link
          to="/index.html#home"
          aria-label="Firanda, back to top"
          className="block overflow-hidden border-t border-current/20 px-4 pt-8 text-center text-[clamp(6rem,20vw,18rem)] font-black lowercase leading-[0.72] tracking-[-0.09em] sm:text-left sm:pl-[12%]"
        >
          firanda.
        </Link>
      </footer>
    </>
  )
}
