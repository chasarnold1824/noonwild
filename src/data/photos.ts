// Photography for the expedition pages. None of these appear in the stories. `credit` shows on the page and links to `source`.
// Hotel images belong to the properties: confirm permission with each one before publishing. `license` is required for CC images.
import { tripPhotos } from './trip-photos';
export type Photo = { src: string; alt: string; credit: string; source: string; license?: [string, string]; pos?: string };
const nps = (id: string) => ({ src: `https://npgallery.nps.gov/GetAsset/${id}/original.jpg?`, source: `https://npgallery.nps.gov/AssetDetail/${id}` });
const lodges = 'https://www.yellowstonenationalparklodges.com/lodgings/hotel/old-faithful-snow-lodge/';
const oo = 'https://galeriemagazine.com/hotel-of-the-week-oneonly-moonlight-basin-montana/';
const ooSrc = (n: string) => `https://cdn.galeriemagazine.com/wp-content/uploads/2026/01/OneOnly-Moonlight-Basin_${n}.jpg`;
export const photos: Record<string, Photo> = {
  ...tripPhotos,
  // Yellowstone page
  wolf: { ...nps('e84039aa-599e-47f6-9f8f-ddd0b309ee59'), src: '/img/expeditions/wolf.jpg', alt: 'A black wolf walking through fresh snow below snow-loaded trees in Yellowstone.', credit: 'NPS / Jacob W. Frank' },
  lamar: { ...nps('a11ac77b-6b0d-4416-9861-3d3e49355c01'), src: '/img/expeditions/lamar.jpg', alt: 'Pink alpenglow on the peaks above the snow-covered Lamar Valley.', credit: 'NPS / Neal Herbert', pos: '30% 100%' },
  pack: { ...nps('955CF95E-155D-451F-67367A1B1AB8D776'), src: '/img/expeditions/pack.jpg', alt: 'Nine wolves of the Gibbon pack on crusted snow, seen from above.', credit: 'National Park Service' },
  mammoth: { ...nps('DFB66148-1DD8-B71B-0B6D35183A9B3566'), src: '/img/expeditions/mammoth.jpg', alt: 'Sunrise through steam over the snow-covered terraces at Mammoth Hot Springs.', credit: 'National Park Service' },
  oldfaithful: { ...nps('47bd2260-55bd-49c1-a17e-6ebff1225410'), src: '/img/expeditions/oldfaithful.jpg', alt: 'Two skiers raise their poles as Old Faithful erupts in winter.', credit: 'NPS / Neal Herbert', pos: '50% 75%' },
  lamarbison: { ...nps('6da08193-cbbc-48cc-8ae2-ea1d83989568'), src: '/img/expeditions/lamarbison.jpg', alt: 'Bison grazing in the Lamar Valley below snow-capped peaks.', credit: 'NPS / Diane Renkin', pos: '62% 50%' },
  snowcoach: { src: 'https://www.yellowstonenationalparklodges.com/content/uploads/2017/04/Snowcoach-Header-Image.jpg', alt: 'A yellow snowcoach stopped on a snow-covered road as a herd of bison walks past.', credit: 'Yellowstone National Park Lodges', source: lodges },
  snowlodge: { src: 'https://www.yellowstonenationalparklodges.com/content/uploads/2017/04/Snow-Lodge-Header.jpg', alt: 'Old Faithful Snow Lodge under snow and a pink sky.', credit: 'Yellowstone National Park Lodges', source: lodges },
  sage: { src: 'https://sagelodge.com/wp-content/uploads/2024/09/Winter-Exterior-3.png', alt: 'Sage Lodge lit at dusk and reflected in its pond, with deer crossing the snow.', credit: 'Sage Lodge', source: 'https://sagelodge.com/' },
  sagelobby: { src: 'https://sagelodge.com/wp-content/uploads/2024/09/The-Lobby-in-Winter-3.png', alt: 'Snowy mountains through the tall lobby windows at Sage Lodge.', credit: 'Sage Lodge', source: 'https://sagelodge.com/' },
  cabins: { src: ooSrc('Alpine-Cabin_'), alt: 'Cabins glowing in the snow below Lone Mountain at One&Only Moonlight Basin.', credit: 'One&Only', source: oo },
  gondola: { src: ooSrc('Sky-Lodge-Gondola'), alt: 'The gondola leaving One&Only Moonlight Basin for the mountain.', credit: 'One&Only', source: oo },
  // Covers
  'new-zealand': { src: 'https://picasso.rosewoodhotelgroup.com/transform/905a2c1b-eca7-4013-9693-61f971bc70a0/RWNMK_Destination_Property-Scenic_Aerial-1', alt: 'Snow-capped mountains across Lake Wakatipu from Rosewood Matakauri.', credit: 'Rosewood Matakauri', source: 'https://www.rosewoodhotels.com/en/matakauri/overview/our-story', pos: '35% 50%' },
  peru: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg/1920px-80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', alt: 'Late light on Machu Picchu below Huayna Picchu.', credit: 'Martin St-Amant', source: 'https://commons.wikimedia.org/wiki/File:80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', license: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], pos: '50% 62%' },
  iceland: { src: 'https://media-prod.elevenexperience.com/elevenweb-prod-media/media/uman2pzs/eleven-df-winter-hero-cover.jpg?w=2560&quality=85', alt: 'Northern lights over Eleven Deplar Farm.', credit: 'Eleven Deplar Farm', source: 'https://elevenexperience.com/lodge-destinations/iceland/eleven-deplar-farm/winter-season', pos: '100% 50%' },
  'south-africa': { src: 'https://www.sabisabi.com/application/files/9916/5685/2300/leopard-cub-safari.jpg', alt: 'A leopard and her cub on a rock.', credit: 'Sabi Sabi', source: 'https://www.sabisabi.com/' },
  india: { src: 'https://cdn.sanity.io/images/ocl5w36p/ihcl_prod/69ac7a724d1606fd34deb0fb2f20e9b6a80fcf20-3840x1860.jpg?w=2400', alt: 'Taj Lake Palace on Lake Pichola at sunrise.', credit: 'Taj Lake Palace', source: 'https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur/gallery', pos: '40% 50%' },
  bhutan: { src: 'https://media.sixsenses.com/B60H3R33/at/s7nbg63v5gcg7tjsw46pv/Punakha_Dzong.jpg?format=webp&width=2400', alt: 'Punakha Dzong beside the river, below green hills.', credit: 'Six Senses Bhutan', source: 'https://www.sixsenses.com/en/hotels-resorts/asia-the-pacific/bhutan/bhutan/lodges/six-senses-punakha/destination/', pos: '75% 50%' },
  japan: { src: 'https://media.hoshinoresorts.com/image/authenticated/s--HeEk0S09--/c_crop,h_2000,w_4000,x_0,y_309/c_scale,h_2000,w_4000/c_fill,g_auto,h_600/f_auto,q_auto/v1697508161/%E5%A4%96%E8%A6%B3%EF%BC%93_vjhaxt.jpg', alt: 'Autumn color and mist along the river at Arashiyama, Kyoto.', credit: 'Hoshinoya Kyoto', source: 'https://hoshinoresorts.com/en/hotels/hoshinoyakyoto/', pos: '62% 50%' },
  galapagos: { src: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Galapagos_%2847395199751%29.jpg', alt: 'Pinnacle Rock and the twin beaches of Bartolomé Island.', credit: 'Pedro Szekely', source: 'https://commons.wikimedia.org/wiki/File:Galapagos_(47395199751).jpg', license: ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'], pos: '72% 50%' },
  thailand: { src: 'https://www.fourseasons.com/alt/img-opt/~70.1530.0,0000-170,4605-3000,0000-1687,5000/publish/content/dam/fourseasons/images/web/KOH/KOH_760_original.jpg', alt: 'Sunset over the bay from a pool villa on Koh Samui.', credit: 'Four Seasons Koh Samui', source: 'https://www.fourseasons.com/kohsamui/photos-and-videos/', pos: '60% 50%' },
  'bali-sumba': { src: 'https://nihi.com/wp-content/uploads/2026/11/nihi-sumba-aerial.jpg', alt: 'Surf rolling onto the long beach below NIHI Sumba.', credit: 'NIHI Sumba', source: 'https://nihi.com/' },
  antarctica: { src: 'https://cdn.sanity.io/images/kq9qn5zn/production/e8f4017af2a82d33033eccb471f753fc573fb1e4-1750x1080.png', alt: 'Two cyclists on the ice beside the pods of White Desert\'s Echo camp.', credit: 'White Desert', source: 'https://white-desert.com/camps/echo-base', pos: '40% 70%' },
};
export const cover = (slug: string): Photo => photos[slug === 'yellowstone' ? 'lamar' : slug];
