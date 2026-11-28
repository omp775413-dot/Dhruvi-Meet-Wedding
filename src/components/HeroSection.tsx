import { useRef } from 'react';
import { ArrowDown, Music, Pause, Play, RotateCcw, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_COPY } from '../data/weddingData';
import { WeddingTuneMode } from '../utils/weddingMusic';
import { OPENING_CONCEPTS, OpeningConcept } from './OpeningExperienceStage';

interface HeroSectionProps {
  isPlaying: boolean;
  isIlluminated: boolean;
  tuneMode: WeddingTuneMode;
  customTrackName: string | null;
  onSelectTuneMode: (mode: WeddingTuneMode) => void;
  onUploadCustomMusic: (file: File) => void;
  onOpenInvitation: () => void;
  onToggleMusic: () => void;
  onReplayOpening: (concept: OpeningConcept) => void;
}

export function HeroSection({
  isPlaying,
  isIlluminated,
  tuneMode,
  customTrackName,
  onSelectTuneMode,
  onUploadCustomMusic,
  onOpenInvitation,
  onToggleMusic,
  onReplayOpening,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadCustomMusic(file);
    }
  };

  return (
    <section
      id="top"
      className="relative z-10 py-14 sm:py-24 border-b border-[#C89B3C]/30 perspective-1400"
    >
      <motion.div
        key={isIlluminated ? 'scroll-open' : 'scroll-idle'}
        initial={{ opacity: 0, rotateX: -18, scaleY: 0.88, y: 24 }}
        animate={{ opacity: 1, rotateX: 0, scaleY: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'top center' }}
        className="preserve-3d max-w-[920px] mx-auto px-5 sm:px-8"
      >
        {/* Top Turned Golden Scroll Rod */}
        <div className="relative mx-auto w-[96%] h-4 bg-gradient-to-b from-[#F6DE97] via-[#C89B3C] to-[#7D5E22] rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.65)] flex items-center justify-between">
          <span className="-ml-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#F6DE97] to-[#8C6A28] border border-[#07100D]" />
          <span className="-mr-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#F6DE97] to-[#8C6A28] border border-[#07100D]" />
        </div>

        {/* Royal Scroll Parchment Canvas (Royal Dark Velvet + Gold) */}
        <div
          className="relative mx-2 sm:mx-4 border-x-2 border-[#C89B3C]/65 bg-gradient-to-b from-[#0E241C] via-[#0B1B15] to-[#0E241C] px-6 py-10 sm:px-14 sm:py-16 text-center"
          style={{
            boxShadow:
              'inset 0 24px 40px -24px rgba(0,0,0,0.85), inset 0 -24px 40px -24px rgba(0,0,0,0.85), 0 0 80px -20px rgba(231, 200, 115, 0.22)',
          }}
        >
          {/* Inner Filigree Border */}
          <div className="border border-[#C89B3C]/35 p-6 sm:p-12">
            {/* Wax Seal Crest */}
            <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-[#A82857] border-2 border-[#F6DE97] flex items-center justify-center font-serif text-sm font-semibold text-[#FAF5EB] shadow-[0_0_20px_rgba(231,200,115,0.4)]">
              D·M
            </div>

            <p
              className="text-base sm:text-lg text-[#EAD39C] tracking-wide"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              {HERO_COPY.invocation}
            </p>

            <p className="mt-5 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F3B7C9] font-medium">
              {HERO_COPY.kicker}
            </p>

            <h1
              className="mt-4 font-serif text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-[#FAF5EB]"
              style={{ textWrap: 'balance' }}
            >
              {HERO_COPY.coupleTitle}
            </h1>

            <div className="my-7 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-[#C89B3C]/65" aria-hidden="true" />
              <span
                className="h-2.5 w-2.5 rotate-45 bg-[#E7C873]"
                style={{ boxShadow: '0 0 12px rgba(231, 200, 115, 0.7)' }}
                aria-hidden="true"
              />
              <span className="h-px w-16 bg-[#C89B3C]/65" aria-hidden="true" />
            </div>

            <p className="font-serif text-2xl sm:text-3xl text-[#EAD39C]">
              {HERO_COPY.subtitle}
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#D6CEBE] max-w-md mx-auto leading-relaxed">
              {HERO_COPY.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenInvitation}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-medium bg-[#A82857] hover:bg-[#8E2048] text-[#FAF5EB] border border-[#E7C873]/60 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C873]"
              >
                <span>Open Invitation</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onToggleMusic}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#07100D] hover:bg-[#10231C] text-[#EAD39C] border border-[#C89B3C]/45 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C873]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Pause Music</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Play Music</span>
                  </>
                )}
              </button>
            </div>

            {/* Wedding Tune Selector + Custom Song Option */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#D6CEBE] mr-1">
                <Music className="w-3.5 h-3.5 text-[#EAD39C]" aria-hidden="true" />
                <span>Music:</span>
              </span>

              {[
                { id: 'mangal-rang' as WeddingTuneMode, label: 'Mangal Rang (Instrumental)' },
                { id: 'piano-strings' as WeddingTuneMode, label: 'Royal Piano & Strings' },
                { id: 'flute-harp' as WeddingTuneMode, label: 'Flute & Harp' },
                { id: 'shehnai' as WeddingTuneMode, label: 'Lagna Shehnai · લગ્ન શરણાઈ' },
              ].map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTuneMode(track.id)}
                  className={`px-3 py-1.5 rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                    tuneMode === track.id
                      ? 'bg-[#C89B3C] text-[#07100D] border-[#F6DE97] font-medium'
                      : 'bg-[#07100D] text-[#D6CEBE] border-[#C89B3C]/35 hover:border-[#C89B3C]'
                  }`}
                >
                  {track.label}
                </button>
              ))}

              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Choose custom wedding song audio file"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border transition-colors whitespace-nowrap shrink-0 max-w-[200px] truncate ${
                  tuneMode === 'custom'
                    ? 'bg-[#C89B3C] text-[#07100D] border-[#F6DE97] font-medium'
                    : 'bg-[#07100D] text-[#EAD39C] border-[#C89B3C]/35 hover:border-[#C89B3C]'
                }`}
              >
                <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {customTrackName ? customTrackName : 'Use Own Song (MP3)'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Turned Golden Scroll Rod */}
        <div className="relative mx-auto w-[96%] h-4 bg-gradient-to-b from-[#F6DE97] via-[#C89B3C] to-[#7D5E22] rounded-full shadow-[0_8px_22px_rgba(0,0,0,0.75)] flex items-center justify-between">
          <span className="-ml-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#F6DE97] to-[#8C6A28] border border-[#07100D]" />
          <span className="-mr-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#F6DE97] to-[#8C6A28] border border-[#07100D]" />
        </div>

        {/* Interactive Opening Concept Switcher Bar */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#D6CEBE] mb-2.5">
            <RotateCcw className="w-3 h-3 text-[#EAD39C]" aria-hidden="true" />
            <span>Replay 3D Opening Ceremony</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {OPENING_CONCEPTS.map((concept) => (
              <button
                key={concept.id}
                type="button"
                onClick={() => onReplayOpening(concept.id)}
                className="px-3 py-1.5 text-xs font-medium text-[#EAD39C] bg-[#0B1914] border border-[#C89B3C]/35 hover:border-[#E7C873] hover:bg-[#122920] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                {concept.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
