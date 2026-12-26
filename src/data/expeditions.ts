// Signature expeditions. `x`/`y` place the pin on /img/maps/world.jpg (percent).
// Only trips with `page: true` get their own page; the rest show as cards until their details are final.
export type Expedition = { slug: string; name: string; place: string; route: string; nights: string; season: string; from?: string; tag?: string; regions: string[]; x: number; y: number; story?: string; page?: boolean; side?: 'l' };
export const expeditions: Expedition[] = [
  { slug: 'yellowstone', name: 'Winter Wolves and Geysers', place: 'Yellowstone and Montana', route: 'Paradise Valley, Old Faithful, Big Sky', nights: '7 nights', season: 'Dec to Mar', regions: ['north-america'], x: 15.91, y: 20.76, story: 'yellowstone-like-hemingway', page: true },
  { slug: 'new-zealand', name: 'South Island Alps to Lakes', place: 'New Zealand', route: 'Christchurch, Aoraki/Mount Cook, Queenstown', nights: '7 nights', season: 'Nov to Mar', regions: ['oceania'], x: 94.54, y: 75.59, story: 'aoraki-mount-cook-freda-du-faur', side: 'l' },
  { slug: 'peru', name: 'Machu Picchu and the Sacred Valley', place: 'Peru', route: 'Lima, Sacred Valley, Machu Picchu, Cusco', nights: '7 nights', season: 'May to Sep', from: '$8,550', regions: ['south-america'], x: 26.42, y: 55.96 },
  { slug: 'iceland', name: 'The Remote North and South Coast', place: 'Iceland', route: 'Reykjavik, Troll Peninsula, Blue Lagoon', nights: '7 nights', season: 'Oct to Mar', regions: ['the-arctic'], x: 41.13, y: 5.26, story: 'iceland-hekla-ida-pfeiffer' },
  { slug: 'south-africa', name: 'First Time in Africa', place: 'South Africa', route: 'Cape Town, Winelands, Sabi Sand', nights: '7 nights', season: 'Sep 2027', from: '$12,500', tag: 'Group of 12', regions: ['southern-africa'], x: 53.35, y: 66.74 },
  { slug: 'india', name: 'Tigers, Forts, Leopards and Lakes', place: 'India', route: 'Udaipur, Jawai, Jodhpur, Ranthambore', nights: '7 nights', season: 'Oct to Apr', from: '$10,550', regions: ['asia'], x: 67.62, y: 33.52, side: 'l' },
  { slug: 'bhutan', name: 'The Art of Being', place: 'Bhutan', route: 'Thimphu, Punakha, Paro', nights: '7 nights', season: 'Mar to May, Sep to Nov', from: '$11,700', regions: ['asia'], x: 71.97, y: 32.3 },
  { slug: 'japan', name: 'Tokyo, Hakone and Kyoto', place: 'Japan', route: 'Tokyo, Hakone, Kyoto', nights: '7 nights', season: 'Apr to May, Oct to Nov', regions: ['asia'], x: 85.53, y: 27.34 },
  { slug: 'galapagos', name: 'Cloud Forest to the Galápagos', place: 'Ecuador', route: 'Quito, Mashpi, Santa Cruz', nights: '7 nights', season: 'Dec to May', regions: ['south-america'], x: 23.85, y: 48.56, story: 'floreana-galapagos-mystery', side: 'l' },
  { slug: 'thailand', name: 'Bangkok, the North and the Beach', place: 'Thailand', route: 'Bangkok, Chiang Mai, Koh Samui', nights: '7 nights', season: 'Nov to Mar', regions: ['asia'], x: 74.82, y: 40.35, side: 'l' },
  { slug: 'bali-sumba', name: 'Bali and Sumba', place: 'Indonesia', route: 'Ubud, Sumba, Jimbaran', nights: '7 nights', season: 'Apr to Oct', regions: ['asia'], x: 79.5, y: 53.64 },
  { slug: 'antarctica', name: 'Baby Penguins and Blue Tunnels', place: 'Antarctica', route: 'Cape Town, Echo Camp, Atka Bay', nights: '8 days', season: 'Late Nov', regions: ['antarctica'], x: 48.71, y: 96.6, story: 'antarctica-expedition-ship-belgica' },
];
