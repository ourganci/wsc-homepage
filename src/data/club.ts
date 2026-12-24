const membershipOrigin = 'https://app.wsc-mainz.de';

type Person = {
  name: string;
  role: string;
  initials: string;
  portrait?: string;
};

type ClubOfficial = Person & { responsibility: string };
type TrainingTeamMember = Person & {
  details?: string[];
};

const officialsByRole: Record<'chair' | 'deputyChair' | 'treasurer' | 'youthLead' | 'sponsorshipLead' | 'auditor', ClubOfficial> = {
  chair: { name: 'Hakan Çakıcı', role: '1. Vorsitzender', responsibility: 'Gesamtleitung und sportliche Leitung', initials: 'HC' },
  deputyChair: { name: 'Idris Coban', role: '2. Vorsitzender', responsibility: 'Verwaltung und Organisation', initials: 'IC' },
  treasurer: { name: 'Hüseyin Bas', role: 'Vorstand', responsibility: 'Finanzen und Buchhaltung', initials: 'HB' },
  youthLead: { name: 'Özden Urgancı', role: 'Jugendbeauftragter', responsibility: 'Jugendarbeit, IT & Digitalisierung', initials: 'ÖU' },
  sponsorshipLead: { name: 'İlyas Duranoğlu', role: 'Sponsorenbeauftragter', responsibility: 'Sponsoring und Partnerschaften', initials: 'İD' },
  auditor: { name: 'Levent Yılmaz', role: 'Kassenprüfer', responsibility: 'Kassenprüfung', initials: 'LY' },
};

const trainingTeam: TrainingTeamMember[] = [
  {
    name: officialsByRole.chair.name,
    initials: officialsByRole.chair.initials,
    role: 'Sportlicher Leiter und Trainer',
    details: [
      'Langjährige Trainings- und Wettkampferfahrung',
      'Bundesligaerfahrung',
      'Bachelorabschluss in Erziehungswissenschaften',
      'Kinder- und Jugendförderung',
    ],
  },
  {
    name: 'Mehmet Çakıcı',
    role: 'Trainer',
    initials: 'MÇ',
    details: ['Türkischer Meister', 'EM-Teilnehmer für die Türkei', 'Langjähriger Bundesligaringer'],
  },
  {
    name: 'Kubilay Çakıcı',
    role: 'Trainer',
    initials: 'KÇ',
    details: ['6-facher Deutscher Meister', 'Bundesligaringer', 'Zahlreiche internationale Platzierungen'],
  },
  {
    name: 'Koray Çakıcı',
    role: 'Trainer',
    initials: 'KÇ',
    details: ['Mehrfacher Landesmeister', 'Langjährige Trainings- und Wettkampferfahrung (Bundesliga)'],
  },
  {
    name: 'Alican Çakıcı',
    role: 'Trainer',
    initials: 'AÇ',
    details: ['Mehrfacher Landesmeister', 'Langjährige Trainings- und Wettkampferfahrung'],
  },
  {
    name: 'Yassin EL Yousfi',
    role: 'Athletiktrainer',
    initials: 'YEY',
    details: ['Zuständig für Kondition und Ausdauer', 'Langjährige Erfahrung als Jugendfußballtrainer'],
  },
];

const trainingAdvisor = {
  name: 'Cengiz Çakıcı',
  role: 'Ehrenamtlicher Berater',
  initials: 'CÇ',
  details: ['A-Lizenz-Trainer'],
  detailGroups: [
    {
      heading: 'Sportlicher Werdegang und Erfolge',
      items: [
        '15 Jahre Bundesliga',
        '8 Jahre Nationalmannschaft',
        '5-facher Deutscher Mannschaftsmeister',
        '2-facher Deutscher Meister',
        '3. Platz bei der Junioren-Weltmeisterschaft',
        '4. Platz beim Weltcup',
        'Zahlreiche internationale Podestplätze',
      ],
    },
    {
      heading: 'Trainerlaufbahn',
      items: [
        'Bundesligatrainer',
        'Landestrainer Nordrhein-Westfalen',
        'Co-Trainer der Frauen-Nationalmannschaft',
      ],
    },
  ],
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
  trialTrainingEmail: 'probetraining@wsc-mainz.de',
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
  showTrainingDetails: false,
  trainingAddress: 'Ob. Austraße 6, 55120 Mainz',
  training: [
    { group: 'Kinder & Jugendliche (6–15 Jahre)', days: 'Dienstag', time: '18:45–20:15' },
    { group: 'Kinder & Jugendliche (6–15 Jahre)', days: 'Freitag', time: '17:15–18:45' },
  ],
  trainingTeam,
  trainingAdvisor,
} as const;
