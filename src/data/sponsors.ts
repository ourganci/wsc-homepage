export interface Sponsor {
  id: string;
  name: string;
  logo: `/${string}`;
  branch?: string;
  contactPerson?: string;
  contactRole?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: `https://${string}`;
}

export const sponsors: Sponsor[] = [
  {
    id: 'akbulut-koc',
    name: 'Juwelier Akbulut & Koç',
    logo: '/images/sponsors/akbulut-koc.png',
    address: 'Boppstraße 7\n55118 Mainz',
    phone: '06131 8904723',
  },
  {
    id: 'bkm',
    name: 'BKM – Bausparkasse Mainz',
    logo: '/images/sponsors/bkm.svg',
    contactPerson: 'Fettah Ökcüm',
    address: 'Boppstraße 20-24\n55118 Mainz',
    phone: '0163 5028150',
    website: 'https://www.bkm.de/berater/fettah-oekcuem',
  },
];
