const membershipOrigin = 'https://app.wsc-mainz.de';

/** Zentral gepflegte Vereinsangaben und bestätigte Trainingsinformationen. */
export const club = {
  name: 'WSC Mainz e.V.',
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
  officials: [
    { name: 'İlyas Duranoğlu', role: 'Sponsorenbeauftragter', focus: 'Sponsoring und Partnerschaften' },
    { name: 'Özden Urgancı', role: 'Jugendbeauftragter', focus: 'Jugendarbeit, IT & Digitalisierung' },
    { name: 'Levent Yılmaz', role: 'Kassenprüfer', focus: 'Kassenprüfung' },
  ],
  trainers: [
    { name: 'Hakan Cakici', focus: 'Sportlicher Leiter und Trainer · Kinder- und Jugendtraining' },
    { name: 'Kubilay Çakıcı', focus: 'Trainer · 6-facher Deutscher Meister · Bundesligaringer' },
    { name: 'Mehmet Çakıcı', focus: 'Trainer · Türkischer Meister · EM-Teilnehmer für die Türkei · langjähriger Bundesligaringer' },
    { name: 'Koray Çakıcı', focus: 'Trainer' },
    { name: 'Alican Çakıcı', focus: 'Trainer' },
  ],
} as const;
