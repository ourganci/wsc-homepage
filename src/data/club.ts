const membershipOrigin = 'https://app.wsc-mainz.de';

type ClubOfficial = {
  name: string;
  functions: string[];
  initials: string;
  portrait?: string;
};

const officialsByRole: Record<'chair' | 'deputyChair' | 'treasurer' | 'youthLead', ClubOfficial> = {
  chair: { name: 'Hakan Cakici', functions: ['1. Vorsitzender', 'Trainer'], initials: 'HC' },
  deputyChair: { name: 'Idris Coban', functions: ['2. Vorsitzender'], initials: 'IC' },
  treasurer: { name: 'Hüseyin Bas', functions: ['Schatzmeister'], initials: 'HB' },
  youthLead: { name: 'Özden Urganci', functions: ['Jugendleiter', 'IT & Digitalisierung'], initials: 'ÖU' },
};

/** Zentral gepflegte Vereinsangaben und bestätigte Trainingsinformationen. */
export const club = {
  name: 'WSC Mainz e.V.',
  fullName: 'WSC Mainz e. V. – Wrestling Sport Club Mainz',
  foundingYear: 2026,
  foundingMonth: 'September',
  membership: {
    applicationUrl: `${membershipOrigin}/antrag`,
    privacyNoticeUrl: `${membershipOrigin}/downloads/datenschutzhinweise.pdf`,
  },
  discipline: 'Ringerverein',
  legalName: 'Wrestling Sport Club Mainz e. V.',
  registeredAddress: {
    street: 'Rheinallee 187',
    postalCode: '55120',
    city: 'Mainz',
    country: 'Deutschland',
  },
  email: 'kontakt@wsc-mainz.de',
  privacyEmail: 'vorstand@wsc-mainz.de',
  phone: '+49 162 7677863',
  board: {
    chair: officialsByRole.chair.name,
    deputyChair: officialsByRole.deputyChair.name,
    treasurer: officialsByRole.treasurer.name,
  },
  officials: Object.values(officialsByRole),
  registryCourt: 'Amtsgericht Mainz',
  registryNumber: 'VR 42764',
  representation: 'Der Verein wird durch jeweils zwei Vorstandsmitglieder gemeinsam vertreten.',
  trainingAddress: 'Ob. Austraße 6, 55120 Mainz',
  training: [
    { group: 'Kinder & Jugendliche (6–15 Jahre)', days: 'Dienstag', time: '18:45–20:15' },
    { group: 'Kinder & Jugendliche (6–15 Jahre)', days: 'Freitag', time: '17:15–18:45' },
  ],
  trainers: [
    { name: officialsByRole.chair.name, focus: 'Kinder- und Jugendtraining · 6–15 Jahre' },
  ],
} as const;
