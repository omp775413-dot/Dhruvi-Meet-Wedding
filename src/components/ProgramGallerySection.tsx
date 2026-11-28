import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_ITEMS, PROGRAM_DAYS } from '../data/weddingData';
import { ResilientImage } from './ResilientImage';

type DayFilter = 'all' | 'dec9' | 'dec10';

export function ProgramGallerySection() {
  const [dayFilter, setDayFilter] = useState<DayFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleDays =
    dayFilter === 'all'
      ? PROGRAM_DAYS
      : PROGRAM_DAYS.filter((day) => day.id === dayFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activePhoto =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <>
      {/* Wedding Events Section */}
      <section
        id="program"
        className="relative z-10 py-16 md:py-24 bg-[#091511] border-b border-[#C89B3C]/30"
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#C89B3C]/35">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
                Wedding Events
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#EAD39C]">
                Shubh Prasang · શુભ પ્રસંગો
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter wedding program by date"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#07100D] border border-[#C89B3C]/40 rounded-sm self-start md:self-auto"
            >
              {[
                { key: 'all' as DayFilter, label: 'All Days' },
                { key: 'dec9' as DayFilter, label: '9 Dec · બુધવાર' },
                { key: 'dec10' as DayFilter, label: '10 Dec · ગુરુવાર' },
              ].map((tab) => {
                const isActive = dayFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setDayFilter(tab.key)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7C873] ${
                      isActive
                        ? 'bg-[#A82857] text-[#FAF5EB]'
                        : 'text-[#D6CEBE] hover:text-[#FAF5EB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 ${
              visibleDays.length > 1 ? 'lg:grid-cols-2' : 'max-w-2xl mx-auto'
            } gap-8`}
          >
            {visibleDays.map((day, dayIndex) => (
              <motion.div
                key={day.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: dayIndex * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#0D1E18] border border-[#C89B3C]/45 p-6 sm:p-8"
              >
                <div className="pb-4 border-b border-[#C89B3C]/30">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#EAD39C]">
                    {day.dateEnglish}
                    <span className="text-[#F3B7C9] mx-2">|</span>
                    <span style={{ fontFamily: 'var(--font-gujarati)' }}>
                      {day.dayGujarati}
                    </span>
                  </h3>
                </div>

                <ul className="mt-4 divide-y divide-[#C89B3C]/15">
                  {day.rituals.map((ritual, idx) => (
                    <li
                      key={`${day.id}-${idx}`}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-[#F3B7C9] tabular-nums whitespace-nowrap shrink-0">
                        {ritual.time}
                      </span>
                      <span
                        className="text-base sm:text-lg font-medium text-[#FAF5EB] text-right"
                        style={{ fontFamily: 'var(--font-gujarati)' }}
                      >
                        {ritual.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="relative z-10 py-16 md:py-24 bg-[#07100D] border-b border-[#C89B3C]/30"
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
              Photo Gallery · તસવીર ઝલક
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#EAD39C]">
              Moments Together
            </h2>
            <p className="mt-4 font-serif italic text-lg sm:text-2xl text-[#FAF5EB]/90 leading-relaxed">
              “No matter how difficult life&apos;s journey is, if you are with me, every path feels easy.”
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View photo: ${item.alt}`}
                className="group block w-full bg-[#0D1E18] border border-[#C89B3C]/40 p-2 hover:border-[#E7C873] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C873]"
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  containerClassName="aspect-[2/3] w-full bg-[#07100D]"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
              </motion.button>
            ))}
          </div>
        </div>

        {activePhoto && (
          <div
            className="fixed inset-0 z-50 bg-[#050B09]/95 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#0D1E18] border border-[#C89B3C] p-3 sm:p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#C89B3C]/30">
                <span className="text-sm font-serif text-[#EAD39C]">
                  {activePhoto.alt}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo viewer"
                  className="inline-flex items-center justify-center w-9 h-9 text-[#FAF5EB] hover:bg-[#142B23] rounded-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                containerClassName="max-h-[72vh] w-full flex items-center justify-center bg-[#07100D]"
                className="max-h-[72vh] w-full object-contain"
              />

              <div className="mt-3 pt-3 border-t border-[#C89B3C]/30 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#C89B3C]/50 text-[#EAD39C] hover:bg-[#142B23] rounded-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Next photo"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#C89B3C]/50 text-[#EAD39C] hover:bg-[#142B23] rounded-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
