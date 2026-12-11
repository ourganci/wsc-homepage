const membershipOrigin = 'https://app.wsc-mainz.de';

/** Zentral gepflegte Vereinsangaben und bestätigte Trainingsinformationen. */
export const club = {
  name: 'WSC Mainz',
  fullName: 'WSC Mainz e. V. – Wrestling Sport Club Mainz',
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
    chair: 'Hakan Cakici',
    deputyChair: 'Idris Coban',
    treasurer: 'Hüseyin Bas',
  },
  registryCourt: 'Amtsgericht Mainz',
  registryNumber: 'VR 42764',
  representation: 'Der Verein wird durch jeweils zwei Vorstandsmitglieder gemeinsam vertreten.',
  trainingAddress: 'Ob. Austraße 6, 55120 Mainz',
  training: [
    { group: 'Kinder & Jugendliche (6–15 Jahre)', days: 'Dienstag', time: '18:45–20:15' },
    { group: 'Kinder & Jugendliche (6–15 Jahre)', days: 'Freitag', time: '17:15–18:45' },
  ],
  trainers: [
    { name: 'Hakan Cakici', focus: 'Kinder- und Jugendtraining · 6–15 Jahre' },
  ],
  plannedGroups: ['Kinder', 'Jugendliche', 'Erwachsene'],
} as const;
