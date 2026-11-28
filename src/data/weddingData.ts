export interface CoupleMember {
  id: 'bride' | 'groom';
  name: string;
  role: string;
  quote: string;
  imageSrc: string;
  imageAlt: string;
}

export interface RitualItem {
  time: string;
  title: string;
}

export interface ProgramDay {
  id: 'dec9' | 'dec10';
  dateEnglish: string;
  dayGujarati: string;
  rituals: RitualItem[];
}

export interface FamilyLine {
  relation: string;
  name: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  aspect: '2:3' | 'wide';
}

export const HERO_COPY = {
  invocation: '॥ શ્રી ગણેશાય નમઃ ॥',
  kicker: 'ARE YOU READY?',
  coupleTitle: 'Dhruvi ❤️ Meet',
  subtitle: 'Wedding Invitation, 10 December 2026',
  tagline: 'A beautiful journey begins here',
};

export const COUNTDOWN_TARGET_ISO = '2026-12-10T10:00:00+05:30';
export const COUNTDOWN_TARGET_LABEL = '10 December 2026, 10:00 AM IST';

export const COUPLE_MEMBERS: CoupleMember[] = [
  {
    id: 'bride',
    name: 'Dhruvi',
    role: 'Bride',
    quote:
      'Graceful, radiant, and full of warmth—the smile that turns every moment into a cherished memory.',
    imageSrc: '/assets/dhruvi-portrait.png',
    imageAlt: 'Dhruvi, Bride',
  },
  {
    id: 'groom',
    name: 'Meet',
    role: 'Groom',
    quote:
      'Gentle in heart and steadfast in love—the promise of a lifetime walked hand in hand.',
    imageSrc: '/assets/meet-portrait.png',
    imageAlt: 'Meet, Groom',
  },
];

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    id: 'dec9',
    dateEnglish: '9 December 2026, Wednesday',
    dayGujarati: 'બુધવાર',
    rituals: [
      { time: '07:00 AM', title: 'ગણેશ સ્થાપના' },
      { time: '07:15 AM', title: 'માંડવો' },
      { time: '07:30 AM', title: 'માટી મુહૂર્ત' },
      { time: '10:30 AM', title: 'મામેરું' },
      { time: '11:30 AM', title: 'ભોજન સમારંભ' },
      { time: '01:00 PM', title: 'હલ્દી રસમ' },
      { time: '04:00 PM', title: 'ગોત્રીજ' },
      { time: '09:00 PM', title: 'રાસ ગરબા' },
    ],
  },
  {
    id: 'dec10',
    dateEnglish: '10 December 2026, Thursday',
    dayGujarati: 'ગુરુવાર',
    rituals: [
      { time: '07:30 AM', title: 'જાન પ્રસ્થાન (હીરાપુરાથી)' },
      { time: '08:00 AM', title: 'જાન આગમન' },
      { time: '08:30 AM', title: 'સ્વાગત અને નાસ્તો' },
      { time: '10:00 AM', title: 'હસ્તમેળાપ' },
      { time: '11:30 AM', title: 'ભોજન સમારંભ' },
      { time: '02:30 PM', title: 'કન્યા વિદાય' },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'couple-1',
    src: '/assets/gallery-1.png',
    alt: 'Dhruvi and Meet together in courtyard',
    aspect: '2:3',
  },
  {
    id: 'couple-2',
    src: '/assets/gallery-2.png',
    alt: 'Dhruvi and Meet golden hour portrait',
    aspect: '2:3',
  },
  {
    id: 'couple-3',
    src: '/assets/gallery-3.png',
    alt: 'Dhruvi and Meet standing beneath trees',
    aspect: '2:3',
  },
  {
    id: 'couple-4',
    src: '/assets/gallery-4.png',
    alt: 'Dhruvi and Meet in garden shade',
    aspect: '2:3',
  },
  {
    id: 'couple-5',
    src: '/assets/gallery-5.png',
    alt: 'Dhruvi and Meet close portrait',
    aspect: '2:3',
  },
  {
    id: 'couple-6',
    src: '/assets/gallery-6.png',
    alt: 'Dhruvi and Meet holding hands',
    aspect: '2:3',
  },
];

export const FAMILY_DATA = {
  heading: 'જાલીસણીયા પરિવાર',
  brideFullName: 'ચિ. ધ્રુવી અશ્વિનભાઈ પટેલ',
  members: [
    { relation: 'દાદા', name: 'સ્વ. ભીખાભાઈ કુંવરજીભાઈ પટેલ' },
    { relation: 'બા', name: 'શ્રીમતી કંચનબેન ભીખાભાઈ પટેલ' },
    { relation: 'પિતા', name: 'શ્રી અશ્વિનભાઈ ભીખાભાઈ પટેલ' },
    { relation: 'માતા', name: 'શ્રીમતી રંજનબેન અશ્વિનભાઈ પટેલ' },
    { relation: 'ભાઈ', name: 'ધાર્મિક અશ્વિનભાઈ પટેલ' },
  ] as FamilyLine[],
  village: 'ગામ: જોષીપુરા, તા. વિરમગામ, જી. અમદાવાદ',
};

export const VENUE_DATA = {
  address: 'Joshipura, Taluka Viramgam, District Ahmedabad, Gujarat, India',
  baraatRoute: 'Baraat: Hirapura ➜ Joshipura',
  mapsUrl: 'https://maps.google.com/?q=Joshipura+Viramgam+Ahmedabad+Gujarat',
};

export const CONTACT_DATA = {
  message: 'We look forward to your presence.',
  phones: ['+91 96624 48202', '+91 81283 48202'],
  email: 'dp12@gmail.com',
};

export const CLOSING_MESSAGE = {
  title: 'ધ્રુવી ❤️ મીત',
  lines: [
    '📅 આજથી જ 10 December 2026 ની શુભ તારીખ આપના મોબાઇલમાં Reminder મૂકી દેજો... ❤️',
    'સમયસર પરિવાર સહિત પધારી આ ખુશીના અવસરને વધુ યાદગાર બનાવશો.',
    '🌸 ધ્રુવી ❤️ મીત તથા સહ પરિવાર તરફથી સ્નેહભર્યું હાર્દિક આમંત્રણ... 🌸',
    '✨ "મળીએ 10 ડિસેમ્બર 2026 ના શુભ અવસરે..." ✨',
  ],
};
