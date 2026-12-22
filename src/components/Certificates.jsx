import ScrollReveal from './ScrollReveal'

const certificateImage = '/images/SERTIFIKAT MAHIR DEV.png'

export default function Certificates({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
  const frameClass = darkMode
    ? 'border-[#B9C5B1]/45 bg-[#2D0A0A] shadow-[12px_12px_0_#4A1515]'
    : 'border-[#590D0D]/45 bg-[#E4E8DF] shadow-[12px_12px_0_#8E9B87]'

  return (
    <ScrollReveal
      as="section"
      id="certificates"
      aria-labelledby="certificates-heading"
      className={`relative isolate overflow-hidden border-b ${borderClass}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className={`absolute -left-40 top-12 h-80 w-80 rounded-full border opacity-40 ${borderClass}`}
        />
        <div
          className={`absolute -right-24 bottom-8 h-64 w-64 rotate-45 border opacity-40 ${borderClass}`}
        />
        <span className="absolute right-6 top-8 font-mono text-[10px] tracking-[0.3em] opacity-50 sm:right-10 sm:top-10">
          01 / CREDENTIAL
        </span>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-5 py-16 text-center sm:px-8 sm:py-24">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] opacity-70 sm:text-xs">
          LEARNING / VERIFIED
        </p>
        <h2
          id="certificates-heading"
          className="text-5xl font-extrabold lowercase leading-none tracking-[-0.06em] sm:text-7xl lg:text-8xl"
        >
          certificates.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-75 sm:text-base">
          A record of learning, practice, and building for the web.
        </p>

        <figure className="mt-10 w-full max-w-5xl sm:mt-14">
          <div className={`relative border p-2 sm:p-4 ${frameClass}`}>
            <span
              aria-hidden="true"
              className="absolute -left-1.5 -top-1.5 h-3 w-3 bg-[#590D0D]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-1.5 -top-1.5 h-3 w-3 bg-[#590D0D]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-[#590D0D]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-[#590D0D]"
            />
            <div className={`border p-1 sm:p-2 ${borderClass}`}>
              <a
                href={certificateImage}
                target="_blank"
                rel="noreferrer"
                aria-label="Open the Mahir.Dev certificate at full size"
                className="block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                <img
                  src={certificateImage}
                  alt="Mahir.Dev Academy certificate for Dasar Web Development, awarded to Firanda Abdur Rozzaq"
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-700 hover:scale-[1.015]"
                />
              </a>
            </div>
          </div>
          <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] opacity-70 sm:text-xs">
            <span>MAHIR.DEV ACADEMY</span>
            <span>DASAR WEB DEVELOPMENT</span>
          </figcaption>
        </figure>
      </div>
    </ScrollReveal>
  )
}
