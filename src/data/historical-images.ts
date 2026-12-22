const historicalImageFolder = '/images/geschichte' as const;

export interface HistoricalImage {
  path: `${typeof historicalImageFolder}/${string}.webp`;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

// Historische Vereinsaufnahmen, konventionell digital aufbereitet (STANDARD_EDIT).
export const historicalImages = [
  {
    path: '/images/geschichte/01-bodenkampf.webp', width: 1600, height: 1132,
    alt: 'Zwei Ringer kämpfen am Boden vor einer gefüllten Tribüne.',
    caption: 'Bodenkampf vor Publikum',
  },
  {
    path: '/images/geschichte/02-siegerehrung.webp', width: 1600, height: 1126,
    alt: 'Drei Sportler stehen mit Medaillen und Trophäen bei einer Siegerehrung.',
    caption: 'Siegerehrung mit Medaillen und Trophäen',
  },
  {
    path: '/images/geschichte/03-wurfszene.webp', width: 1487, height: 1088,
    alt: 'Ein Ringer hebt seinen Gegner von der Matte, während der Kampfrichter zusieht.',
    caption: 'Wurfansatz auf der Matte',
  },
  {
    path: '/images/geschichte/04-trainergespraech.webp', width: 1423, height: 1163,
    alt: 'Ein Ringer im Trikot spricht mit einem Mann in Trainingsjacke.',
    caption: 'Gespräch in der Sporthalle',
  },
  {
    path: '/images/geschichte/05-jubel-halle.webp', width: 1600, height: 1088,
    alt: 'Zwei Männer jubeln vor der Tribüne. Einer hebt den Arm.',
    caption: 'Jubel in der Sporthalle',
  },
  {
    path: '/images/geschichte/06-kampfszene-boden.webp', width: 1600, height: 1136,
    alt: 'Zwei Ringer kämpfen am Boden. Ein Kampfrichter kniet dicht daneben.',
    caption: 'Kampfszene am Boden',
  },
  {
    path: '/images/geschichte/07-wettkampf-technik.webp', width: 1600, height: 1193,
    alt: 'Ein Ringer greift seinen Gegner, der sich mit beiden Händen auf der Matte abstützt.',
    caption: 'Ringtechnik im Wettkampf',
  },
  {
    path: '/images/geschichte/08-jubel-schultern.webp', width: 1526, height: 1034,
    alt: 'Ein Ringer ist auf den Schultern mehrerer jubelnder Menschen zu sehen.',
    caption: 'Jubel auf den Schultern der Menge',
  },
  {
    path: '/images/geschichte/09-siegererklaerung.webp', width: 1600, height: 1076,
    alt: 'Ein Kampfrichter hebt den Arm eines Ringers, während der andere sich nach vorne beugt.',
    caption: 'Kampfrichter hebt den Arm des Siegers',
  },
] as const satisfies readonly HistoricalImage[];

const [, , , trainerConversation, , , competitionTechnique] = historicalImages;
export const championshipPhotos = [competitionTechnique, trainerConversation];
export const galleryPhotos = historicalImages.filter((image) => image !== trainerConversation && image !== competitionTechnique);
