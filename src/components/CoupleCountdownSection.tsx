import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  COUNTDOWN_TARGET_ISO,
  COUNTDOWN_TARGET_LABEL,
  COUPLE_MEMBERS,
} from '../data/weddingData';
import { ResilientImage } from './ResilientImage';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateCountdown(): CountdownParts {
  const target = new Date(COUNTDOWN_TARGET_ISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: false,
  };
}

export function CoupleCountdownSection() {
  const [countdown, setCountdown] = useState<CountdownParts>(() => calculateCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {/* Couple Section */}
      <section
        id="couple"
        className="relative z-10 py-16 md:py-24 bg-[#091511] border-b border-[#C89B3C]/30"
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
              The Couple · વર-કન્યા
            </p>
            <h2
              className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#EAD39C]"
              style={{ textWrap: 'balance' }}
            >
              Dhruvi &amp; Meet
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {COUPLE_MEMBERS.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#0D1E18] border border-[#C89B3C]/45 p-5 sm:p-7 flex flex-col"
              >
                <div className="bg-[#07100D] border border-[#C89B3C]/30 p-2">
                  <ResilientImage
                    src={member.imageSrc}
                    alt={member.imageAlt}
                    title={`${member.name}, ${member.role}`}
                    containerClassName="aspect-[2/3] w-full bg-[#07100D]"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="mt-6 text-center">
                  <div className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
                    {member.role}
                  </div>
                  <h3 className="mt-1.5 font-serif text-3xl text-[#FAF5EB]">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#D6CEBE] max-w-sm mx-auto">
                    “{member.quote}”
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section
        id="countdown"
        className="relative z-10 py-14 md:py-20 bg-[#07100D] text-[#FAF5EB] border-b border-[#C89B3C]/35"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[960px] mx-auto px-6 md:px-10 text-center"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
            Counting Down To The Auspicious Moment
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#EAD39C]">
            {COUNTDOWN_TARGET_LABEL}
          </h2>

          {countdown.isComplete ? (
            <p className="mt-8 font-serif text-2xl text-[#EAD39C]">
              The auspicious wedding celebrations have begun.
            </p>
          ) : (
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: 'Days', gujarati: 'દિવસ', value: countdown.days },
                { label: 'Hours', gujarati: 'કલાક', value: countdown.hours },
                { label: 'Minutes', gujarati: 'મિનિટ', value: countdown.minutes },
                { label: 'Seconds', gujarati: 'સેકન્ડ', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="bg-[#0D1E18] border border-[#C89B3C]/50 py-6 px-4"
                  style={{
                    boxShadow: '0 0 30px -12px rgba(231, 200, 115, 0.25)',
                  }}
                >
                  <div className="font-serif text-4xl sm:text-5xl text-[#F6DE97] tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[#F3B7C9]">
                    {unit.label}
                  </div>
                  <div
                    className="mt-0.5 text-[11px] text-[#D6CEBE]"
                    style={{ fontFamily: 'var(--font-gujarati)' }}
                  >
                    {unit.gujarati}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </section>
    </>
  );
}
