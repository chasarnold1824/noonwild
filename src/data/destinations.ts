import { unsplash } from '../lib';

// One entry per destination page (/destinations/<slug>/), grouped by world region so the
// homepage and destination index show a handful of regions, not every country or park.
// `regions` are the story `region` values (countries, parks) that belong on the page.
// `img` is optional: without one, the page uses its newest story's hero.
export const destinations: (Omit<Destination, 'img' | 'pos'> & { img?: string; pos?: string })[] = [
  { slug: 'east-africa', name: 'East Africa', regions: ['East Africa', 'Kenya', 'Tanzania', 'Rwanda', 'Uganda'], img: '/img/lions-greeting.jpg', pos: '62% 50%',
    blurb: "Mountain gorillas in Rwanda and Uganda, the Nile at Murchison Falls, and classic safari country in Kenya and Tanzania." },
  { slug: 'southern-africa', name: 'Southern Africa', regions: ['Southern Africa', 'Botswana', 'Namibia', 'Zambia', 'Zimbabwe', 'South Africa'], img: unsplash('photo-1759252973843-957dc1b5e0e5', 1600), pos: '50% 55%', // mokoros in the Okavango Delta, Ed Wingate / Unsplash
    blurb: 'The Okavango Delta, the dunes of the Namib, walking safaris in Zambia, and some of the most exclusive camps in Africa.' },
  { slug: 'south-america', name: 'South America', regions: ['South America', 'The Pantanal', 'Pantanal', 'Patagonia', 'Galápagos', 'Galapagos', 'Peru', 'Brazil', 'Chile', 'Argentina', 'Ecuador'], img: unsplash('photo-1595600896602-6b9052fe0c5b', 1600), pos: '52% 45%',
    blurb: 'Jaguars in the Pantanal, the granite towers of Patagonia, and the Galápagos, where the wildlife never learned to fear people.' },
  { slug: 'the-arctic', name: 'The Arctic', regions: ['The Arctic', 'Svalbard', 'Northern Norway', 'Norway', 'Iceland', 'Greenland', 'Lapland'], img: '/img/polar-bear.jpg', pos: '68% 50%',
    blurb: 'Svalbard by expedition ship, the northern lights over Alta, and the explorers who went north first.' },
  { slug: 'antarctica', name: 'Antarctica', regions: ['Antarctica'], img: unsplash('photo-1551415923-a2297c7fda79', 1600), pos: '40% 55%',
    blurb: 'Penguin colonies, blue ice, and the last continent, reached by expedition ship.' },
  { slug: 'north-america', name: 'North America', regions: ['North America', 'Yellowstone', 'Canadian Rockies', 'The Canadian Rockies', 'Banff', 'Jasper', 'Alaska', 'Canada', 'United States', 'Grand Canyon', 'Arizona', 'Denali'], img: unsplash('photo-1778704828743-31586fcea70d', 1600), pos: '50% 60%',
    blurb: "Wolves in Yellowstone, the Grand Canyon's South Rim, and the glacier lakes and railway hotels of the Canadian Rockies." },
  { slug: 'central-america', name: 'Central America', regions: ['Central America', 'Guatemala', 'Honduras', 'Panama', 'Belize', 'Costa Rica', 'Mexico'], img: '/img/copan-stela.jpg', pos: '36% 50%',
    blurb: 'Maya cities in the jungle, cloud forests, and volcano lakes.' },
  { slug: 'oceania', name: 'Oceania', regions: ['Oceania', 'New Zealand', 'Australia', 'Tasmania'],
    blurb: 'The Southern Alps of New Zealand, Tasmania\'s wild highlands, and the mountaineers and naturalists who got there first.' },
  { slug: 'north-africa-middle-east', name: 'North Africa and the Middle East', regions: ['North Africa and the Middle East', 'Egypt', 'Oman', 'Jordan', 'Morocco'],
    blurb: 'Temples on the Nile, the Empty Quarter, and desert journeys that began with an explorer.' },
  { slug: 'south-asia', name: 'South Asia', regions: ['South Asia', 'Sri Lanka', 'India', 'Nepal', 'Bhutan', 'Maldives'],
    blurb: "Leopards in Sri Lanka's Yala, tigers in India's forests, the Himalaya, and the colonial officers and naturalists who wrote it all down." },
  { slug: 'east-asia', name: 'East Asia', regions: ['East Asia', 'Japan'],
    blurb: "Japan's pilgrim trails, onsen and temple cities, and the naturalists who walked them first." },
  { slug: 'southeast-asia', name: 'Southeast Asia', regions: ['Southeast Asia', 'Vietnam', 'Laos', 'Cambodia', 'Thailand', 'Malaysia', 'Indonesia', 'Philippines'],
    blurb: "Sarawak's rainforest and river mouths, orangutans and proboscis monkeys in Borneo, and the collectors who found the birds." },
];
export type Destination = { slug: string; name: string; regions: string[]; img: string; pos: string; blurb: string };

// A story's region can name several places ("Kenya, Botswana and Tanzania"); split it into parts.
export const regionParts = (region: string) =>
  [region, ...region.split(/\s*(?:,|\band\b|&)\s*/)].map(r => r.trim()).filter(Boolean);
export const storyInDestination = (region: string, d: Destination) =>
  regionParts(region).some(r => d.regions.includes(r));
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Every destination with a page: the list above, plus one generated automatically for any
// published story whose region is not covered yet (so a new story never lands on a missing page).
export function withAutoDestinations(stories: { data: { region: string; image: string; imagePosition?: string } }[]): Destination[] {
  const out: Destination[] = destinations.map(d => {
    const first = stories.find(s => storyInDestination(s.data.region, d as Destination));
    return { ...d, img: d.img ?? first?.data.image ?? '/img/lion-dusk.jpg', pos: d.pos ?? first?.data.imagePosition ?? '50% 50%' };
  });
  for (const s of stories) {
    if (out.some(d => storyInDestination(s.data.region, d))) continue;
    const name = s.data.region;
    out.push({ slug: slugify(name), name, regions: [name], img: s.data.image, pos: s.data.imagePosition ?? '50% 50%',
      blurb: `Noon Wild's stories from ${name}, and how to travel there now.` });
  }
  return out;
}
