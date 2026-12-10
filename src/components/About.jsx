import { useEffect, useRef, useState } from 'react';

export default function About({ darkMode }) {
  const borderClass = darkMode ? 'border-[#4A1515]' : 'border-[#8E9B87]';
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Mulai animasi saat bagian atas konten masuk ke tengah layar, selesai saat di-scroll ke bawah
      const start = windowHeight * 0.45;
      const end = -rect.height * 0.35;
      const rawProgress = (start - rect.top) / (start - end);

      // Batasi nilai progress strictly antara 0 (posisi awal kanan) hingga 1 (melebar penuh di bawah)
      const clamped = Math.min(1, Math.max(0, rawProgress));
      setProgress(clamped);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hitung perubahan posisi & ukuran foto pada layar desktop (kolom kiri = 5/12 = 41.666%)
  const leftPercent = 41.6667 * (1 - progress);
  const widthPercent = 58.3333 + 41.6667 * progress;
  const topPercent = 48 * progress; // Foto turun perlahan ke area bawah

  return (
    <section id="about" className={`border-b ${borderClass}`}>
      {/* BARIS 1: Judul "THE developer." dengan garis bawah pemisah */}
      <div className={`px-6 pt-16 pb-10 border-b ${borderClass}`}>
        <span className="block text-xs font-mono uppercase tracking-widest mb-2">
          THE
        </span>
        <h2 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none lowercase">
          developer.
        </h2>
      </div>

      {/* BARIS 2: Area Konten & Foto Expanding */}
      <div ref={containerRef} className="relative">
        {/* Grid 2 Kolom (Garis vertikal tetap ada di tengah) */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Kolom Kiri (5 Kolom): Paragraf Monospace + Tombol */}
          <div
            className={`md:col-span-5 px-6 py-12 md:py-16 flex flex-col justify-between border-b md:border-b-0 md:border-r ${borderClass}`}
          >
            <div className="font-mono text-sm leading-relaxed space-y-5">
              <p>
                I&apos;m a 16-year-old web developer based in Java, Indonesia.
                Currently studying at SMAIT HSI Boarding School, I&apos;m
                someone who loves trying new things—whether that&apos;s building
                websites, cooking, doing calisthenics, playing games, or diving
                into a good book.
              </p>
              <p>
                Above all, I strive to keep learning, stay curious, and become a
                better person every single day.
              </p>
            </div>

            <div className="mt-12">
              <a
                href="#works"
                className={`inline-block px-5 py-2.5 text-xs font-mono uppercase tracking-widest border transition-colors ${
                  darkMode
                    ? 'border-[#B9C5B1] hover:bg-[#B9C5B1] hover:text-[#240606]'
                    : 'border-[#590D0D] hover:bg-[#590D0D] hover:text-[#B9C5B1]'
                }`}
              >
                LEARN MORE
              </a>
            </div>
          </div>

          {/* Kolom Kanan Kosong (7 Kolom) sebagai ruang awal foto */}
          <div className="hidden md:block md:col-span-7 min-h-115" />
        </div>

        {/* Ruang Ekstra di Bawah untuk Menampung Foto saat Melebar Penuh */}
        <div className="hidden md:block h-85" />

        {/* Foto Desktop yang Melebar & Turun Mengikuti Scroll */}
        <div
          style={{
            left: `${leftPercent}%`,
            width: `${widthPercent}%`,
            top: `${topPercent}%`,
          }}
          className="hidden md:block absolute z-10 px-6 pt-6 h-125 transition-all duration-75 ease-out"
        >
          <div className="w-full h-full overflow-hidden">
            <img
              src="/images/gw.jpg"
              alt="Firanda Portrait"
              className="w-full h-full object-cover contrast-110"
            />
          </div>
        </div>

        {/* Tampilan Foto Normal Khusus Layar HP (Mobile) */}
        <div className="md:hidden p-6 pt-0">
          <div className="w-full h-80 overflow-hidden">
            <img
              src="/images/gw.jpg"
              alt="Firanda Portrait"
              className="w-full h-full object-cover contrast-110"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
