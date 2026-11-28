import { useState } from 'react';
import { Menu, Pause, Play, X } from 'lucide-react';

interface HeaderProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_LINKS = [
  { label: 'Couple', href: '#couple' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Events', href: '#program' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Family', href: '#family' },
  { label: 'Venue', href: '#venue' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ isPlaying, onToggleMusic }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#07100D]/92 backdrop-blur-md border-b border-[#C89B3C]/35 text-[#FAF5EB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#EAD39C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C873]"
        >
          Dhruvi ❤️ Meet
        </a>

        {/* Zone 2: Single-Line Sticky Menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#D6CEBE]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#FAF5EB] hover:border-[#E7C873] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C873]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Music Play/Pause & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-[#A82857] hover:bg-[#8E2048] text-[#FAF5EB] border border-[#E7C873]/45 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C873]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause Music</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play Music</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#EAD39C] hover:bg-[#10231C] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#E7C873]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#C89B3C]/30 bg-[#07100D] px-6 py-3">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-2 text-sm font-medium text-[#EAD39C] hover:text-[#FAF5EB]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
