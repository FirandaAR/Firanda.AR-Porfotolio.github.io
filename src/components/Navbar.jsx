import { useState, useEffect } from 'react'

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [times, setTimes] = useState({
    jakarta: '',
    makkah: '',
    madinah: '',
    tokyo: '',
    london: '',
  })

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const formatTime = (timeZone) =>
        new Intl.DateTimeFormat('en-GB', {
          timeZone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(now)

      setTimes({
        jakarta: formatTime('Asia/Jakarta'),
        makkah: formatTime('Asia/Riyadh'),
        madinah: formatTime('Asia/Riyadh'),
        tokyo: formatTime('Asia/Tokyo'),
        london: formatTime('Europe/London'),
      })
    }

    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [])

  // Komponen isi ticker dengan highlight kotak marun khusus Jakarta
  const TickerItems = () => (
    <div className="flex items-center gap-6 px-3 font-mono text-xs tracking-wider uppercase">
      <span
        className={`px-2.5 py-1 font-semibold ${
          darkMode
            ? 'bg-[#B9C5B1] text-[#2B0707]'
            : 'bg-[#590D0D] text-[#E4E8DF]'
        }`}
      >
        JAKARTA {times.jakarta} WIB
      </span>
      <span>/</span>
      <span>MAKKAH {times.makkah} AST</span>
      <span>/</span>
      <span>MADINAH {times.madinah} AST</span>
      <span>/</span>
      <span>TOKYO {times.tokyo} JST</span>
      <span>/</span>
      <span>LONDON {times.london} GMT</span>
      <span>/</span>
    </div>
  )

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        darkMode
          ? 'bg-[#240606] border-[#4A1515] text-[#B9C5B1]'
          : 'bg-[#B9C5B1] border-[#8E9B87] text-[#590D0D]'
      }`}
    >
      <div className="flex items-stretch h-14">
        {/* Kolom 1: Logo Kiri dengan garis pembatas kanan */}
        <a
          href="#"
          className={`px-6 flex items-center text-2xl font-black tracking-tighter lowercase border-r ${
            darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
          }`}
        >
          firanda.
        </a>

        {/* Kolom 2: Jam Berjalan di Tengah */}
        <div className="flex-1 overflow-hidden flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            <TickerItems />
            <TickerItems />
            <TickerItems />
          </div>
        </div>

        {/* Kolom 3: Tombol LIGHT/DARK dengan kotak kecil */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-5 flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest border-l cursor-pointer transition-opacity hover:opacity-75 ${
            darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
          }`}
        >
          <span>{darkMode ? 'LIGHT' : 'DARK'}</span>
          <span
            className={`w-3 h-3 border inline-block ${
              darkMode
                ? 'border-[#B9C5B1] bg-transparent'
                : 'border-[#590D0D] bg-[#590D0D]'
            }`}
          />
        </button>

        {/* Kolom 4: Tombol Menu Garis Dua (=) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className={`px-5 flex flex-col justify-center gap-1.5 border-l cursor-pointer transition-opacity hover:opacity-75 ${
            darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]'
          }`}
        >
          <span
            className={`w-6 h-[1.5px] block transition-transform ${
              darkMode ? 'bg-[#B9C5B1]' : 'bg-[#590D0D]'
            } ${menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`}
          />
          <span
            className={`w-6 h-[1.5px] block transition-transform ${
              darkMode ? 'bg-[#B9C5B1]' : 'bg-[#590D0D]'
            } ${menuOpen ? '-rotate-45 -translate-y-1' : ''}`}
          />
        </button>
      </div>

      {/* Dropdown Menu saat tombol garis dua diklik */}
      {menuOpen && (
        <nav
          className={`border-t px-6 py-6 flex flex-col sm:flex-row justify-end gap-6 sm:gap-10 text-lg font-bold lowercase ${
            darkMode
              ? 'bg-[#240606] border-[#4A1515]'
              : 'bg-[#B9C5B1] border-[#8E9B87]'
          }`}
        >
          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
            className="hover:opacity-60"
          >
            about.
          </a>
          <a
            href="#works"
            onClick={() => setMenuOpen(false)}
            className="hover:opacity-60"
          >
            works.
          </a>
          <a
            href="#services"
            onClick={() => setMenuOpen(false)}
            className="hover:opacity-60"
          >
            services.
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="hover:opacity-60"
          >
            contact.
          </a>
        </nav>
      )}
    </header>
  )
}
