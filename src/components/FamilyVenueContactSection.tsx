import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLOSING_MESSAGE,
  CONTACT_DATA,
  FAMILY_DATA,
  VENUE_DATA,
} from '../data/weddingData';

export function FamilyVenueContactSection() {
  return (
    <>
      {/* Family Section */}
      <section
        id="family"
        className="relative z-10 py-16 md:py-24 bg-[#091511] border-b border-[#C89B3C]/30"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[820px] mx-auto px-6 md:px-10"
        >
          <div className="bg-[#0D1E18] border border-[#C89B3C]/45 p-8 sm:p-12 text-center">
            <p className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
              Family · પરિવાર
            </p>
            <h2
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#EAD39C]"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              {FAMILY_DATA.heading}
            </h2>

            <p
              className="mt-4 text-xl sm:text-2xl font-semibold text-[#F3B7C9]"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              {FAMILY_DATA.brideFullName}
            </p>

            <dl className="mt-8 divide-y divide-[#C89B3C]/20 border-y border-[#C89B3C]/30 text-left max-w-lg mx-auto">
              {FAMILY_DATA.members.map((member) => (
                <div
                  key={member.relation}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <dt
                    className="text-sm font-semibold text-[#EAD39C]"
                    style={{ fontFamily: 'var(--font-gujarati)' }}
                  >
                    {member.relation}
                  </dt>
                  <dd
                    className="text-base text-[#FAF5EB]"
                    style={{ fontFamily: 'var(--font-gujarati)' }}
                  >
                    {member.name}
                  </dd>
                </div>
              ))}
            </dl>

            <p
              className="mt-6 text-sm sm:text-base font-medium text-[#D6CEBE]"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              {FAMILY_DATA.village}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Venue & Contact Section */}
      <section className="relative z-10 py-16 md:py-24 bg-[#07100D] border-b border-[#C89B3C]/30">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Venue Card with Interactive Google Maps Embed */}
          <div
            id="venue"
            className="bg-[#0D1E18] border border-[#C89B3C]/45 p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
                Venue · લગ્ન સ્થળ
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#EAD39C]">
                Wedding Location
              </h2>

              <div className="mt-5 space-y-3 text-base text-[#FAF5EB] leading-relaxed">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#F3B7C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{VENUE_DATA.address}</span>
                </p>
                <p className="pt-3 border-t border-[#C89B3C]/25 font-medium text-[#EAD39C]">
                  {VENUE_DATA.baraatRoute}
                </p>
              </div>

              {/* Embedded Google Map */}
              <div className="mt-6 border border-[#C89B3C]/40 bg-[#07100D] overflow-hidden">
                <iframe
                  title="Wedding Venue Map — Joshipura, Viramgam, Ahmedabad"
                  src="https://maps.google.com/maps?q=Joshipura,Viramgam,Ahmedabad,Gujarat&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-52 border-0 grayscale-[20%] contrast-[1.05]"
                />
              </div>
            </div>

            <div className="mt-6">
              <a
                href={VENUE_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#A82857] hover:bg-[#8E2048] text-[#FAF5EB] border border-[#E7C873]/55 rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C873]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact Card */}
          <div
            id="contact"
            className="bg-[#0D1E18] border border-[#C89B3C]/45 p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#F3B7C9] font-medium">
                Contact · સંપર્ક
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#EAD39C]">
                Get in Touch
              </h2>
              <p className="mt-4 text-base text-[#D6CEBE]">
                {CONTACT_DATA.message}
              </p>

              <div className="mt-8 space-y-4 border-t border-[#C89B3C]/25 pt-6">
                {CONTACT_DATA.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-base sm:text-lg font-medium text-[#FAF5EB] hover:text-[#EAD39C] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F3B7C9] shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}

                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="flex items-center gap-3 text-base sm:text-lg font-medium text-[#FAF5EB] hover:text-[#EAD39C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F3B7C9] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_DATA.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C89B3C]/20 text-xs text-[#D6CEBE]">
              Joshipura, Taluka Viramgam, District Ahmedabad, Gujarat, India
            </div>
          </div>
        </div>
      </section>

      {/* Closing Message Footer */}
      <footer className="relative z-10 bg-[#050B09] text-[#FAF5EB] py-16 md:py-20 border-t border-[#C89B3C]/40">
        <div className="max-w-[820px] mx-auto px-6 md:px-10 text-center">
          <div className="border border-[#C89B3C]/45 bg-[#0B1914] p-8 sm:p-12 space-y-4">
            <h2
              className="font-serif text-3xl sm:text-4xl text-[#EAD39C]"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              {CLOSING_MESSAGE.title}
            </h2>

            <div
              className="space-y-3 text-sm sm:text-base leading-relaxed text-[#FAF5EB]"
              style={{ fontFamily: 'var(--font-gujarati)' }}
            >
              {CLOSING_MESSAGE.lines.map((line, index) => (
                <p key={index} className={index === 3 ? 'text-[#F3B7C9] font-medium pt-2' : ''}>
                  {line}
                </p>
              ))}
            </div>

            <div className="pt-6 border-t border-[#C89B3C]/30 flex items-center justify-center">
              <a
                href="#top"
                className="text-xs uppercase tracking-[0.2em] text-[#EAD39C] hover:text-[#FAF5EB] transition-colors"
              >
                Back to Top
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
