import { Link } from 'react-router-dom'
import RollingText from './RollingText'

export default function Contact({ darkMode, showContactSection = true }) {
  const ctaSurfaceClass = darkMode ? 'bg-[#240606]' : 'bg-[#C5D3BE]'
  const ctaInkClass = darkMode ? 'text-[#B9C5B1]' : 'text-[#2B3528]'
  const ctaBorderClass = darkMode
    ? 'border-[#B9C5B1]/25'
    : 'border-[#3C4A38]/25'
  const ctaAccentClass = darkMode ? 'text-[#C5D3BE]' : 'text-[#781A18]'
  const footerClass = darkMode
    ? 'bg-[#B9C5B1] text-[#240606]'
    : 'bg-[#781A18] text-[#C5D3BE]'
  return (
    <>
      {showContactSection && (
        <section
          id="contact"
          className={`grid grid-cols-1 border-y ${ctaSurfaceClass} ${ctaInkClass} ${ctaBorderClass} md:grid-cols-2`}
        >
          <div
            className={`flex flex-col items-start justify-center border-b px-6 py-14 sm:px-10 sm:py-20 md:border-b-0 md:border-r lg:px-14 ${ctaBorderClass}`}
          >
            <span className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em]">
              WANT TO
            </span>
            <h2
              className={`mb-5 text-6xl font-extrabold lowercase leading-[0.85] tracking-[-0.05em] sm:text-7xl lg:text-8xl ${ctaAccentClass}`}
            >
              chat?
            </h2>
            <p className="mb-8 max-w-sm text-base leading-relaxed opacity-85">
              Got a project in mind? I&apos;d love to hear about it.
            </p>
            <Link
              to="/contact"
              className="roll-button inline-flex items-center justify-between gap-10 border border-current px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-150 hover:bg-[#781A18] hover:text-[#C5D3BE] focus-visible:bg-[#781A18] focus-visible:text-[#C5D3BE]"
            >
              CONTACT ME
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="relative min-h-72 overflow-hidden sm:min-h-96 md:min-h-[32rem]">
            <img
              src="/images/firanda.jpeg"
              alt="Firanda portrait"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-110"
            />
          </div>
        </section>
      )}

      <footer className={footerClass}>
        <nav className="grid grid-cols-3 border-b border-current/20">
          <Link
            to="/about"
            className="roll-button roll-button--filled flex min-h-24 items-center justify-center border-r border-current/20 text-xs font-mono uppercase tracking-widest sm:text-base"
          >
            <RollingText>About</RollingText>
          </Link>
          <Link
            to="/projects"
            className="roll-button roll-button--filled flex min-h-24 items-center justify-center border-r border-current/20 text-xs font-mono uppercase tracking-widest sm:text-base"
          >
            <RollingText direction="down">Projects</RollingText>
          </Link>
          <Link
            to="/contact"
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
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          aria-label="Firanda, back to top"
          className="block overflow-hidden border-t border-current/20 px-4 pt-8 text-center text-[clamp(6rem,20vw,18rem)] font-black lowercase leading-[0.72] tracking-[-0.09em] sm:text-left sm:pl-[12%]"
        >
          firanda.
        </Link>
      </footer>
    </>
  )
}
