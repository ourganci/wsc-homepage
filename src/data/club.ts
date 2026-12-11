/** Vereinsangaben, die noch bestätigt oder ergänzt werden müssen. */
export const club = {
  name: 'WSC',
  discipline: 'Ringerverein',
  email: 'kontakt@example.org', // PLATZHALTER: echte Vereinsadresse eintragen
  address: 'Sporthalle / Vereinsadresse hier ergänzen', // PLATZHALTER
  training: [
    { group: 'Kindertraining', days: 'Mo. & Mi.', time: '17:00–18:30' },
    { group: 'Jugendtraining', days: 'Mo. & Mi.', time: '18:30–20:00' },
    { group: 'Erwachsene', days: 'Di. & Do.', time: '19:00–20:30' },
  ],
  trainers: [
    { name: 'Trainername', focus: 'Nachwuchstraining' },
    { name: 'Trainername', focus: 'Jugendtraining' },
    { name: 'Trainername', focus: 'Erwachsenentraining' },
  ],
} as const;
