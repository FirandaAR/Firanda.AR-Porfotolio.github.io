export default function About({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'

  return (
    <section id="about" className={`border-b ${borderClass}`}>
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Kolom Kiri: Judul Besar "the developer." */}
        <div
          className={`md:col-span-5 px-6 py-12 md:py-20 flex flex-col justify-between border-b md:border-b-0 md:border-r ${borderClass}`}
        >
          <div>
            <span className="block text-xl sm:text-2xl font-medium tracking-tight mb-1">
              the
            </span>
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-none lowercase">
              developer.
            </h2>
          </div>

          <p className="mt-8 font-mono text-xs uppercase tracking-widest opacity-70">
            01 / About Me — Ngawi, ID
          </p>
        </div>

        {/* Kolom Kanan: Cerita & Tombol Aksi */}
        <div className="md:col-span-7 px-6 py-12 md:py-20 flex flex-col justify-between">
          <div className="space-y-6 text-xl sm:text-2xl md:text-[26px] font-medium leading-relaxed">
            <p>
              I&apos;m a 16-year-old web developer based in Java, Indonesia.
              Currently studying at{' '}
              <span className="underline decoration-2 underline-offset-4">
                SMAIT HSI Boarding School
              </span>
              , I&apos;m someone who loves trying new things—whether that&apos;s
              building websites, cooking, doing calisthenics, playing games, or
              diving into a good book.
            </p>
            <p className="opacity-85">
              Above all, I strive to keep learning, stay curious, and become a
              better person every single day.
            </p>
          </div>

          {/* Tombol Interaktif ala Mijobello */}
          <div className="mt-10 pt-8 border-t border-current/15 flex flex-wrap items-center justify-between gap-4">
            <a
              href="#works"
              className={`group inline-flex items-center gap-3 px-6 py-3 text-sm font-mono uppercase tracking-widest border transition-all ${
                darkMode
                  ? 'border-[#B9C5B1] hover:bg-[#B9C5B1] hover:text-[#240606]'
                  : 'border-[#590D0D] hover:bg-[#590D0D] hover:text-[#B9C5B1]'
              }`}
            >
              <span>see my works</span>
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <div className="flex flex-wrap gap-2 text-xs font-mono uppercase opacity-75">
              <span className={`px-3 py-1 border ${borderClass}`}>#Coding</span>
              <span className={`px-3 py-1 border ${borderClass}`}>
                #Calisthenics
              </span>
              <span className={`px-3 py-1 border ${borderClass}`}>
                #Cooking
              </span>
              <span className={`px-3 py-1 border ${borderClass}`}>
                #Reading
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
