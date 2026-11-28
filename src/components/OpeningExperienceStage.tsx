import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { HERO_COPY } from '../data/weddingData';

export type OpeningConcept =
  | 'palace-doors'
  | 'light-cord'
  | 'clock-countdown'
  | 'magic-mirror'
  | 'peacock-feather'
  | 'royal-scroll';

export const OPENING_CONCEPTS: { id: OpeningConcept; label: string }[] = [
  { id: 'palace-doors', label: 'Palace Doors' },
  { id: 'light-cord', label: 'Light Cord' },
  { id: 'clock-countdown', label: 'Clock' },
  { id: 'magic-mirror', label: 'Magic Mirror' },
  { id: 'peacock-feather', label: 'Peacock Feather' },
  { id: 'royal-scroll', label: 'Royal Scroll' },
];

interface OpeningExperienceStageProps {
  isOpen: boolean;
  activeConcept: OpeningConcept;
  onSelectConcept: (concept: OpeningConcept) => void;
  onBeginOpening?: () => void;
  onCompleteOpening: () => void;
}

export function OpeningExperienceStage({
  isOpen,
  activeConcept,
  onSelectConcept,
  onBeginOpening,
  onCompleteOpening,
}: OpeningExperienceStageProps) {
  const [isTriggering, setIsTriggering] = useState(false);

  // Light cord drag state
  const [pullOffset, setPullOffset] = useState(0);
  const [isDraggingCord, setIsDraggingCord] = useState(false);
  const cordStartYRef = useRef<number | null>(null);

  // Magic mirror pointer tilt state
  const [mirrorTilt, setMirrorTilt] = useState({ rx: 0, ry: 0 });

  const fireOpening = (delayMs = 820) => {
    if (isTriggering) return;
    onBeginOpening?.();
    setIsTriggering(true);
    window.setTimeout(() => {
      onCompleteOpening();
      window.setTimeout(() => {
        setIsTriggering(false);
        setPullOffset(0);
      }, 450);
    }, delayMs);
  };

  // Light cord pointer handlers
  const handleCordDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isTriggering) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    cordStartYRef.current = e.clientY;
    setIsDraggingCord(true);
  };

  const handleCordMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingCord || cordStartYRef.current === null || isTriggering) return;
    const delta = Math.max(0, Math.min(86, e.clientY - cordStartYRef.current));
    setPullOffset(delta);
    if (delta >= 44) {
      setIsDraggingCord(false);
      cordStartYRef.current = null;
      fireOpening(680);
    }
  };

  const handleCordUp = () => {
    if (!isDraggingCord || isTriggering) return;
    setIsDraggingCord(false);
    cordStartYRef.current = null;
    if (pullOffset < 10 || pullOffset >= 44) {
      setPullOffset(52);
      window.setTimeout(() => setPullOffset(0), 180);
      fireOpening(680);
    } else {
      setPullOffset(0);
    }
  };

  // Magic mirror subtle 3D parallax
  const handleMirrorMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMirrorTilt({ rx: -ny * 14, ry: nx * 14 });
  };

  const glowRatio = isTriggering ? 1 : Math.min(1, 0.25 + pullOffset / 65);

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-stage"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#050B09] text-[#FAF5EB] flex flex-col justify-between px-4 sm:px-8 py-6 overflow-y-auto select-none"
        >
          {/* Ambient Golden Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden"
          >
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[840px] h-[640px] rounded-full transition-all duration-500"
              style={{
                opacity: isTriggering ? 0.95 : 0.35,
                transform: `scale(${isTriggering ? 1.5 : 1})`,
                background:
                  'radial-gradient(circle, rgba(231,200,115,0.34) 0%, rgba(168,40,87,0.12) 45%, transparent 72%)',
              }}
            />
          </div>

          {/* Top Sacred Title */}
          <div className="relative z-10 text-center pt-2">
            <p
              className="text-sm sm:text-base text-[#EAD39C]"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              {HERO_COPY.invocation}
            </p>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl text-[#FAF5EB]">
              {HERO_COPY.coupleTitle}
            </h1>
          </div>

          {/* Center 3D Interactive Stage */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-4 perspective-1400">
            {/* 1. ROYAL PALACE DOOR OPENING */}
            {activeConcept === 'palace-doors' && (
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => fireOpening(950)}
                  aria-label="Open the Royal Palace Doors to reveal the wedding invitation"
                  className="group relative w-[270px] sm:w-[330px] h-[340px] sm:h-[390px] perspective-1400 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C873]"
                >
                  {/* Glowing Inner Chamber revealed behind doors */}
                  <div className="absolute inset-2 rounded-t-full border border-[#E7C873]/60 bg-gradient-to-b from-[#173D2F] via-[#0D251C] to-[#07100D] flex flex-col items-center justify-center p-6 text-center shadow-[inset_0_0_60px_rgba(231,200,115,0.45)]">
                    <span className="font-serif text-2xl sm:text-3xl text-[#F6DE97]">
                      Dhruvi ❤️ Meet
                    </span>
                    <span className="mt-2 text-xs uppercase tracking-[0.22em] text-[#F3B7C9]">
                      10 December 2026
                    </span>
                  </div>

                  {/* Left 3D Palace Door */}
                  <motion.div
                    animate={
                      isTriggering
                        ? { rotateY: -108 }
                        : { rotateY: 0 }
                    }
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'left center' }}
                    className="preserve-3d absolute top-0 left-0 w-1/2 h-full rounded-tl-[135px] sm:rounded-tl-[165px] bg-gradient-to-br from-[#0F3327] via-[#0A221A] to-[#061510] border-2 border-[#C89B3C] flex items-center justify-end pr-3 shadow-2xl"
                  >
                    <div className="w-full h-[76%] border border-[#C89B3C]/40 rounded-tl-[110px] mr-1 flex items-center justify-end pr-2">
                      <span className="w-4 h-4 rounded-full border-2 border-[#F6DE97] bg-[#C89B3C] shadow-[0_0_12px_rgba(231,200,115,0.8)]" />
                    </div>
                  </motion.div>

                  {/* Right 3D Palace Door */}
                  <motion.div
                    animate={
                      isTriggering
                        ? { rotateY: 108 }
                        : { rotateY: 0 }
                    }
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'right center' }}
                    className="preserve-3d absolute top-0 right-0 w-1/2 h-full rounded-tr-[135px] sm:rounded-tr-[165px] bg-gradient-to-bl from-[#0F3327] via-[#0A221A] to-[#061510] border-2 border-[#C89B3C] flex items-center justify-start pl-3 shadow-2xl"
                  >
                    <div className="w-full h-[76%] border border-[#C89B3C]/40 rounded-tr-[110px] ml-1 flex items-center justify-start pl-2">
                      <span className="w-4 h-4 rounded-full border-2 border-[#F6DE97] bg-[#C89B3C] shadow-[0_0_12px_rgba(231,200,115,0.8)]" />
                    </div>
                  </motion.div>
                </button>
                <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[#EAD39C]">
                  Tap Royal Palace Doors to Enter
                </p>
              </div>
            )}

            {/* 2. PULL THE LIGHT CORD */}
            {activeConcept === 'light-cord' && (
              <div className="flex flex-col items-center">
                <div className="w-7 h-5 bg-gradient-to-b from-[#C89B3C] to-[#8C6A28] rounded-t-sm border-b border-[#E7C873]/50" />
                <div
                  className="relative w-14 h-16 rounded-full border border-[#E7C873]/50 flex items-center justify-center transition-all duration-300"
                  style={{
                    background: isTriggering
                      ? 'radial-gradient(circle, #FFF7DC 10%, #F6DE97 48%, rgba(200,155,60,0.4) 100%)'
                      : `radial-gradient(circle, rgba(246,222,151,${glowRatio}) 0%, rgba(200,155,60,0.18) 65%, rgba(16,32,26,0.6) 100%)`,
                    boxShadow: isTriggering
                      ? '0 0 85px 26px rgba(246, 222, 151, 0.78)'
                      : `0 0 ${18 + pullOffset * 0.7}px ${4 + pullOffset * 0.15}px rgba(231, 200, 115, ${glowRatio * 0.6})`,
                  }}
                >
                  <svg viewBox="0 0 24 28" className="w-6 h-7" aria-hidden="true">
                    <path
                      d="M 8 4 L 8 15 Q 10 19 12 15 Q 14 19 16 15 L 16 4"
                      fill="none"
                      stroke={isTriggering ? '#FFFFFF' : '#F6DE97'}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <button
                  type="button"
                  onPointerDown={handleCordDown}
                  onPointerMove={handleCordMove}
                  onPointerUp={handleCordUp}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fireOpening(680);
                    }
                  }}
                  aria-label="Pull or tap the golden light cord"
                  className="group flex flex-col items-center cursor-grab active:cursor-grabbing touch-none pt-1 pb-4 px-10 focus-visible:outline-2 focus-visible:outline-[#E7C873]"
                >
                  <div
                    className="w-0.5 bg-gradient-to-b from-[#C89B3C] via-[#E7C873] to-[#C89B3C] transition-[height] duration-150 ease-out"
                    style={{ height: `${96 + pullOffset}px` }}
                  />
                  <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F6DE97] to-[#9E7827] border border-[#FFF5D6]/50" />
                  <span className="mt-1 w-6 h-9 rounded-b-full bg-gradient-to-b from-[#C89B3C] via-[#A82857] to-[#6E1737] border border-[#E7C873]/50 shadow-lg" />
                  <span className="mt-5 text-xs uppercase tracking-[0.22em] text-[#EAD39C]">
                    Pull Down or Tap Golden Cord
                  </span>
                </button>
              </div>
            )}

            {/* 3. CLOCK COUNTDOWN */}
            {activeConcept === 'clock-countdown' && (
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => fireOpening(900)}
                  aria-label="Unlock the auspicious wedding clock to open the invitation"
                  className="group relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 border-[#C89B3C] bg-gradient-to-b from-[#0F2A20] to-[#06110D] flex items-center justify-center cursor-pointer shadow-[0_0_55px_rgba(200,155,60,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C873]"
                >
                  <div className="absolute inset-3 rounded-full border border-[#E7C873]/40" />

                  {/* Roman / Hour Markers */}
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                    <span
                      key={deg}
                      className="absolute top-3 left-1/2 -translate-x-1/2 w-0.5 h-2.5 bg-[#EAD39C]/75 origin-[50%_116px] sm:origin-[50%_132px]"
                      style={{ transform: `translateX(-50%) rotate(${deg}deg)` }}
                    />
                  ))}

                  {/* Auspicious Time Dial Label */}
                  <div className="mt-20 text-center">
                    <span className="block font-serif text-lg text-[#F6DE97] tabular-nums">
                      10:00 AM IST
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#F3B7C9]">
                      10 Dec 2026
                    </span>
                  </div>

                  {/* Hour Hand -> lands on 10 */}
                  <motion.span
                    animate={isTriggering ? { rotate: 300 } : { rotate: 210 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-1.5 h-16 bg-[#E7C873] rounded-full origin-bottom"
                  />

                  {/* Minute Hand -> lands on 12 */}
                  <motion.span
                    animate={isTriggering ? { rotate: 720 } : { rotate: 90 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-1 h-24 bg-[#FAF5EB] rounded-full origin-bottom"
                  />

                  {/* Center Brass Pin */}
                  <span className="relative z-10 w-4 h-4 rounded-full bg-[#A82857] border-2 border-[#F6DE97]" />
                </button>
                <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[#EAD39C]">
                  Tap Clock to Set Auspicious Hour
                </p>
              </div>
            )}

            {/* 4. MAGIC MIRROR */}
            {activeConcept === 'magic-mirror' && (
              <div className="flex flex-col items-center">
                <motion.button
                  type="button"
                  onPointerMove={handleMirrorMove}
                  onPointerLeave={() => setMirrorTilt({ rx: 0, ry: 0 })}
                  onClick={() => fireOpening(850)}
                  animate={
                    isTriggering
                      ? { rotateY: 18, scale: 1.08, opacity: 0.9 }
                      : { rotateX: mirrorTilt.rx, rotateY: mirrorTilt.ry, scale: 1 }
                  }
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  aria-label="Touch the Magic Mirror to reveal the wedding invitation"
                  className="preserve-3d relative w-[240px] sm:w-[270px] h-[330px] sm:h-[360px] rounded-[999px] border-4 border-[#C89B3C] bg-gradient-to-br from-[#16362B] via-[#091813] to-[#050B09] p-4 flex flex-col items-center justify-center overflow-hidden cursor-pointer shadow-[0_0_65px_rgba(231,200,115,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C873]"
                >
                  <div className="absolute inset-3 rounded-[999px] border border-[#E7C873]/45 pointer-events-none" />

                  {/* Animated Mirror Sheen */}
                  <div
                    aria-hidden="true"
                    className="animate-mirror-sheen pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#F6DE97]/20 to-transparent"
                  />

                  <Sparkles className="w-7 h-7 text-[#E7C873] mb-3" aria-hidden="true" />
                  <span className="font-serif text-3xl text-[#FAF5EB]">
                    Dhruvi ❤️ Meet
                  </span>
                  <span
                    className="mt-2 text-xs text-[#F3B7C9]"
                    style={{ fontFamily: 'var(--font-gujarati)' }}
                  >
                    ૧૦ ડિસેમ્બર ૨૦૨૬
                  </span>
                </motion.button>
                <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[#EAD39C]">
                  Touch the Magic Mirror
                </p>
              </div>
            )}

            {/* 5. PEACOCK FEATHER MAGIC */}
            {activeConcept === 'peacock-feather' && (
              <div className="flex flex-col items-center">
                <motion.button
                  type="button"
                  onClick={() => fireOpening(900)}
                  animate={
                    isTriggering
                      ? { rotateZ: 14, rotateY: 24, scale: 1.15 }
                      : { rotateZ: 0, rotateY: 0, scale: 1 }
                  }
                  whileHover={{ scale: 1.04, rotateZ: 3 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  aria-label="Tap the Peacock Feather to unleash golden magic and reveal the invitation"
                  className="preserve-3d relative w-64 h-80 flex flex-col items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C873]"
                >
                  {/* Stylized Iridescent Mor Pankh SVG */}
                  <svg
                    viewBox="0 0 200 280"
                    className="w-52 h-72 drop-shadow-[0_0_28px_rgba(231,200,115,0.45)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="featherOuter" cx="50%" cy="40%" r="55%">
                        <stop offset="0%" stopColor="#1B6B4F" />
                        <stop offset="65%" stopColor="#0D4230" />
                        <stop offset="100%" stopColor="#C89B3C" />
                      </radialGradient>
                      <radialGradient id="featherEye" cx="50%" cy="45%" r="50%">
                        <stop offset="0%" stopColor="#0A1B3F" />
                        <stop offset="48%" stopColor="#184E77" />
                        <stop offset="78%" stopColor="#2A9D8F" />
                        <stop offset="100%" stopColor="#E7C873" />
                      </radialGradient>
                    </defs>
                    {/* Stem */}
                    <path
                      d="M 100 265 Q 98 160 100 58"
                      fill="none"
                      stroke="#E7C873"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Feather Plume */}
                    <ellipse
                      cx="100"
                      cy="102"
                      rx="66"
                      ry="86"
                      fill="url(#featherOuter)"
                      stroke="#E7C873"
                      strokeWidth="1.5"
                    />
                    {/* Peacock Eye */}
                    <ellipse cx="100" cy="96" rx="34" ry="44" fill="url(#featherEye)" />
                    <ellipse cx="100" cy="94" rx="14" ry="18" fill="#07100D" />
                    <circle cx="105" cy="88" r="4" fill="#F6DE97" />
                  </svg>
                </motion.button>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#EAD39C]">
                  Tap Peacock Feather Magic
                </p>
              </div>
            )}

            {/* 6. ROYAL SCROLL */}
            {activeConcept === 'royal-scroll' && (
              <div className="flex flex-col items-center">
                <motion.button
                  type="button"
                  onClick={() => fireOpening(900)}
                  animate={
                    isTriggering
                      ? { scaleY: 1.55, rotateX: 0 }
                      : { scaleY: 1, rotateX: 14 }
                  }
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  aria-label="Untie and unroll the Royal Scroll"
                  className="preserve-3d relative w-[280px] sm:w-[340px] py-10 px-6 bg-gradient-to-b from-[#173D2F] via-[#0E271E] to-[#173D2F] border-y-4 border-[#C89B3C] flex flex-col items-center justify-center cursor-pointer shadow-[0_0_55px_rgba(231,200,115,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C873]"
                >
                  {/* Left & Right Brass Scroll Finials */}
                  <span className="absolute -top-2.5 -left-3 w-6 h-5 rounded-full bg-[#E7C873] border border-[#07100D]" />
                  <span className="absolute -top-2.5 -right-3 w-6 h-5 rounded-full bg-[#E7C873] border border-[#07100D]" />
                  <span className="absolute -bottom-2.5 -left-3 w-6 h-5 rounded-full bg-[#E7C873] border border-[#07100D]" />
                  <span className="absolute -bottom-2.5 -right-3 w-6 h-5 rounded-full bg-[#E7C873] border border-[#07100D]" />

                  {/* Wax Seal */}
                  <span className="w-16 h-16 rounded-full bg-[#A82857] border-2 border-[#F6DE97] flex items-center justify-center font-serif text-xl text-[#FAF5EB] shadow-lg">
                    D &amp; M
                  </span>
                  <span className="mt-4 font-serif text-xl text-[#EAD39C]">
                    Royal Wedding Scroll
                  </span>
                </motion.button>
                <p className="mt-6 text-xs uppercase tracking-[0.22em] text-[#EAD39C]">
                  Tap Seal to Unroll Royal Scroll
                </p>
              </div>
            )}
          </div>

          {/* Bottom Concept Switcher Bar */}
          <div className="relative z-10 max-w-2xl mx-auto w-full text-center space-y-3 pb-2">
            <p
              className="text-xs text-[#F3B7C9]"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              ઉપરોક્ત થીમ પસંદ કરો અથવા ટચ કરીને આમંત્રણ ખોલો
            </p>
            <div
              role="group"
              aria-label="Choose interactive opening style"
              className="flex flex-wrap items-center justify-center gap-1.5"
            >
              {OPENING_CONCEPTS.map((concept) => {
                const isSelected = activeConcept === concept.id;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => onSelectConcept(concept.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#C89B3C] text-[#07100D] border-[#F6DE97]'
                        : 'bg-[#0B1914] text-[#D6CEBE] border-[#C89B3C]/35 hover:border-[#C89B3C]'
                    }`}
                  >
                    {concept.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
