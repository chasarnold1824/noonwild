// Photography for the eleven trips beyond Yellowstone. Hotel images belong to the properties: confirm permission before publishing.
import type { Photo } from './photos';
const wm = (h: string, file: string, alt: string, credit: string, lic: string, pos?: string): Photo => ({
  src: `https://upload.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h}/${file}/1920px-${file}`, alt, credit, pos,
  source: `https://commons.wikimedia.org/wiki/File:${file}`,
  license: [`CC ${lic}`, `https://creativecommons.org/licenses/${lic.toLowerCase().replace(' ', '/')}/`],
});
const at = (credit: string, source: string, base = '', tail = '') => (file: string, alt: string, pos?: string): Photo => ({ src: base + file + tail, alt, credit, source, pos });
const sd = 'https://images.scottdunn.com/t_hero_xlrg_img/', tab = 'https://static.prod.r53.tablethotels.com/media/hotels/slideshow_images_staged/large/';
const babylon = at('Babylonstoren', 'https://babylonstoren.com/about', sd + 'south-africa/accommodation/babylonstoren/');
const sabi = at('Sabi Sabi', 'https://www.sabisabi.com/', 'https://www.sabisabi.com/application/files/');
const wd = at('White Desert', 'https://white-desert.com/stay/trips/early-emperor-penguins', 'https://cdn.sanity.io/images/kq9qn5zn/production/', '?w=2000');
const capella = at('Capella Ubud', 'https://www.capellahotels.com/ubud', 'https://capellahotels.com/assets/img/site_images/ubud/');
const nihi = at('NIHI Sumba', 'https://nihi.com/', 'https://nihi.com/wp-content/webp-express/webp-images/uploads/');
const six = at('Six Senses Bhutan', 'https://www.sixsenses.com/en/resorts/bhutan/lodges/six-senses-thimphu/destination', 'https://media.sixsenses.com/B60H3R33/at/', '?format=webp&width=2000');
const mashpi = at('Mashpi Lodge', 'https://www.metropolitan-touring.com/ecuador/mashpi-lodge/', 'https://www.metropolitan-touring.com/wp-content/uploads/');
const pikaia = at('Pikaia Lodge', 'https://www.scottdunn.com/us/ecuador/hotels/pikaia-lodge', sd + 'ecuador/accommodation/pikaia-lodge/');
const taj = at('Taj Lake Palace', 'https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur/gallery', 'https://cdn.sanity.io/images/ocl5w36p/ihcl_prod/', '?w=2000');
const jawai = at('SUJÁN JAWAI', 'https://thesujanlife.com/sujan-camps/sujan-jawai', sd + 'india/accommodation/sujn-jawai-leopard-camp/');
const amanT = at('Aman Tokyo', 'https://www.aman.com/tokyo', 'https://www.aman.com/sites/default/files/styles/central_carousel_small/public/');
const amanK = at('Aman Kyoto', 'https://www.aman.com/resorts/aman-kyoto', 'https://www.aman.com/sites/default/files/styles/central_carousel_small/public/');
const cook = at('Mt Cook Lakeside Retreat', 'https://www.scottdunn.com/us/new-zealand/hotels/mount-cook-lakeside-retreat', sd + 'new-zealand/accommodation/mount-cook-lakeside-retreat/');
const matakauri = at('Rosewood Matakauri', 'https://www.rosewoodhotels.com/en/matakauri/overview/our-story', 'https://picasso.rosewoodhotelgroup.com/transform/');
const belmond = at('Belmond', 'https://www.belmond.com/', 'https://img.belmond.com/f_auto/t_2580x1299/photos/', '.jpg');
const samui = at('Four Seasons Koh Samui', 'https://www.fourseasons.com/kohsamui/photos-and-videos/', 'https://www.fourseasons.com/alt/img-opt/~70.1530.0,0000-', '_original.jpg');
const ks = '-3000,0000-1687,5000/publish/content/dam/fourseasons/images/web/KOH/KOH_';

export const tripPhotos: Record<string, Photo> = {
  // Earlier covers, now used inside the pages
  machu: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg/1920px-80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', alt: 'Late light on Machu Picchu below Huayna Picchu.', credit: 'Martin St-Amant', source: 'https://commons.wikimedia.org/wiki/File:80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', license: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], pos: '50% 62%' },
  lakepalace: { src: 'https://cdn.sanity.io/images/ocl5w36p/ihcl_prod/69ac7a724d1606fd34deb0fb2f20e9b6a80fcf20-3840x1860.jpg?w=2400', alt: 'Taj Lake Palace on Lake Pichola at sunrise.', credit: 'Taj Lake Palace', source: 'https://www.tajhotels.com/en-in/hotels/taj-lake-palace-udaipur/gallery', pos: '40% 50%' },
  bartolome: { src: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Galapagos_%2847395199751%29.jpg', alt: 'Pinnacle Rock and the twin beaches of Bartolomé Island.', credit: 'Pedro Szekely', source: 'https://commons.wikimedia.org/wiki/File:Galapagos_(47395199751).jpg', license: ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'], pos: '72% 50%' },
  echo: { src: 'https://cdn.sanity.io/images/kq9qn5zn/production/e8f4017af2a82d33033eccb471f753fc573fb1e4-1750x1080.png', alt: 'Two cyclists on the ice beside the pods of White Desert\'s Echo camp.', credit: 'White Desert', source: 'https://white-desert.com/camps/echo-base', pos: '40% 70%' },
  // South Africa
  capegrace: { src: 'https://k3-prod-afar-media.s3.us-west-2.amazonaws.com/brightspot/53/d8/9cb527424225a750283d51049d6d/cape-grace-marina-view.jpg', alt: 'Cape Grace on its quay in the yacht basin, Cape Town.', credit: 'Cape Grace', source: 'https://www.afar.com/hotels/cape-grace-review' },
  boulders: wm('0c', 'Penguins_at_Boulders_Beach_04.jpg', 'African penguins at Boulders Beach near Cape Town.', 'Satdeep Gill', 'BY-SA 4.0'),
  babylon: babylon('8581894102023.jpg', 'White Cape Dutch cottages at Babylonstoren below the mountains.', '70% 50%'),
  babylongarden: babylon('8581874102023.jpg', 'Gardeners carrying baskets past the ponds and lavender at Babylonstoren.', '40% 50%'),
  babylonvines: babylon('715683-gardens-babylonstoren-the-winelands-south-africa-southern-africa-africa.jpeg', 'Orchards and gardens at Babylonstoren, with vineyards and mountains behind.', '75% 50%'),
  lion: sabi('7216/6382/5741/lion-sabi-sabi-game-drive.jpg', 'A lion seen from a game drive at Sabi Sabi.'),
  elephant: sabi('3216/5685/2297/african-elephant.jpg', 'An African elephant at Sabi Sabi.'),
  zebras: sabi('4616/6382/5732/zebras-watering-hole-sabi-sabi.jpg', 'Zebras drinking at a waterhole at Sabi Sabi.'),
  // Antarctica
  emperors: wd('7cdb4e4998fe7f85b6ae33a21db3d991c332f4f7-2000x1333.jpg', 'Emperor penguins at the Atka Bay colony.'),
  icecave: wd('727cb22c944e4e55ca8cb6215c25981b9a231572-2000x1333.jpg', 'Inside a blue ice cave in Queen Maud Land.'),
  nunatak: wd('c1991197e52a01e66920ae5fd7715dfa5483c09c-2000x1333.jpg', 'Hikers on a rock peak above the Antarctic ice.'),
  pod: wd('ed162c97159041683b2d00415377bf9535ceaf05-2352x1568.jpg', 'A bedroom inside a heated sky pod at Echo camp.'),
  nelson: belmond('mnh/mnh-ext02', 'The pink front of the Mount Nelson hotel above its fountain garden.'),
  // Bali and Sumba
  capella: capella('ubud-home01.jpg', 'A lantern-lit tent in the forest at Capella Ubud.'),
  capellavalley: capella('ubud-accommodation-tent-river-exterior.jpg', 'A tent on stilts above the forested river valley at Capella Ubud.', '75% 60%'),
  tirta: wm('48', 'Bali_-_bathing_%28Melukat%29_at_Pura_Tirta_Empul_%282025%29_-_img_03.jpg', 'Bathers under the spring water spouts at Tirta Empul temple.', 'Chainwit.', 'BY 4.0'),
  nihihorses: nihi('sites/2/2025/10/horses-running-on-nihiwatu-beach-800x800.jpg.webp', 'Horses running along Nihiwatu Beach on Sumba.', '50% 60%'),
  ratenggaro: wm('59', 'Rumah_Kampung_adat_Ratenggaro_-_Sumba_Barat_Daya.jpg', 'A tall thatched house in the village of Ratenggaro, Sumba.', 'Allwyn Wawyn', 'BY-SA 4.0'),
  raffles: at('Raffles Bali', 'https://hoteldesigns.net/industry-news/in-pictures-raffles-brand-arrives-in-bali/', 'https://hoteldesigns.net/wp-content/uploads/2020/07/')('429810-2000x1500.jpg', 'Sunset over a pool villa at Raffles Bali.'),
  // Bhutan
  thimphu: six('bp9g263v7k57998jk2x7hkp/Thimphu_Palace_in_the_Sky_Reflecting_Pond.jpg', 'The reflecting pond at Six Senses Thimphu.'),
  buddha: six('4569qcfg75j8tr459w5sqpb/Buddha_Point.jpg', 'The Buddha Dordenma statue above Thimphu.'),
  tdzong: six('cskz2fk3kzvr6hfz2jfbgh/Thimphu_Dzong_from_distance.jpg', 'Tashichho Dzong in the Thimphu valley.'),
  dochula: six('rbk5s3nrbnw4vkmfn9kkhqw/Dochula_Pass2.jpg', 'Stupas at the Dochula Pass.'),
  punakha: six('fhxj53tz7cmrmxm78xg9sckk/Flying_Farmhouse_and_paddy_fields_with_farmers.jpg', 'Farmers in the rice terraces below Six Senses Punakha.'),
  bridge: six('h7sgc9h98nfmtsq4f55vmt5/Suspension_bridge_in_Punakha.jpg', 'The long suspension bridge at Punakha, hung with prayer flags.'),
  paro: six('kfhr2gc7xw5cw7r5sjjmmkjv/Host_seeting_up_terrace_3.jpg', 'A host setting the terrace at Six Senses Paro.'),
  tigersnest: wm('3d', 'Taktsang_Monastery%2C_Bhutan_03.jpg', "Tiger's Nest monastery on its cliff above the Paro valley.", 'Bernard Gagnon', 'BY-SA 4.0'),
  // Ecuador
  gangotena: wm('a7', 'Palacio_Gangotena%2C_Quito.jpg', 'Casa Gangotena on Plaza San Francisco, Quito.', 'Bernard Gagnon', 'BY-SA 3.0'),
  mashpi: mashpi('2026/09/mashpi-lodge-panoramic.webp', 'Mashpi Lodge in the cloud forest.'),
  dragonfly: mashpi('2026/09/mashpi-lodge-dragonfly.webp', 'The open Dragonfly gondola above the forest canopy at Mashpi.'),
  hummingbird: mashpi('2022/10/mashpi-lodge-reserve-photography-hummingbird.jpg', 'Hummingbirds at a feeder in the Mashpi reserve, with a photographer behind.'),
  pikaia: pikaia('8249982012020.jpeg', 'Pikaia Lodge on its crater, with the Pacific and the islands beyond.', '40% 50%'),
  sealion: wm('1d', 'Gal%C3%A1pagos_sea_lion%2C_Santa_Fe_Island_02.jpg', 'A Galápagos sea lion on Santa Fe Island.', 'Bernard Gagnon', 'BY-SA 4.0'),
  tortoise: wm('3f', 'Santa_Cruz_giant_tortoise_03.jpg', 'A giant tortoise on Santa Cruz Island.', 'Bernard Gagnon', 'BY-SA 4.0'),
  // Iceland
  edition: at('The Reykjavik EDITION', 'https://www.scottdunn.com/us/iceland/hotels/the-reykjavik-edition', 'https://images.scottdunn.com/c_fill,f_auto,q_auto,h_772,w_1920/iceland/accommodation/the-reykjavik-edition/')('845377442022.jpeg', 'A harbor-view room at The Reykjavik EDITION.'),
  hallgrims: wm('9a', 'Hallgrimskirkja_7_%2825326836501%29.jpg', 'Hallgrímskirkja church in Reykjavik.', 'Tony Hisgett', 'BY 2.0', '50% 30%'),
  deplar: { src: 'https://elevenexperience.com/media/m5shp2id/deplar-arm-exterior-winter.jpg', alt: 'Deplar Farm in the winter snow.', credit: 'Eleven Deplar Farm', source: 'https://elevenexperience.com/lodge-destinations/iceland/eleven-deplar-farm/winter-season' },
  gullfoss: wm('6e', 'Iceland_-_2017-02-22_-_Gullfoss_-_3684.jpg', 'Gullfoss waterfall edged with winter ice.', 'Pierre-Selim Huard', 'BY 4.0'),
  skogafoss: wm('79', 'Sk%C3%B3gafoss_Waterfall%2C_Iceland%2C_20240720_1330_2993.jpg', 'Skógafoss waterfall on the south coast.', 'Jakub Hałun', 'BY 4.0'),
  umi: { src: 'https://d363suj4pdptk4.cloudfront.net/externalApps/d28a0c14-8260-4d8d-8715-b88c10e4df59/conversion/WS-PropertyGalleryLarge/assets/136406.webp?q=60', alt: 'UMI Hotel on the coastal plain below the cliffs at dusk.', credit: 'UMI Hotel', source: 'https://www.elegantresorts.co.uk/luxury-properties/iceland/umi-hotel' },
  retreat: at('The Retreat at Blue Lagoon', 'https://guide.michelin.com/en/article/travel/retreat-blue-lagoon-iceland-moss-michelin-key-star', 'https://d3h1lg3ksw6i6b.cloudfront.net/media/image/2025/10/08/')('2a9c0400fd744d75b637935e209c9839_The_Retreat_at_Blue_Lagoon_Iceland_Moss_MICHELIN_Key_Star_pool.jpg', 'Bathers in the milky blue water at the Blue Lagoon.'),
  // India
  lakepool: taj('cd2a63e4f63cea25e4e23ff88ea8b2cb473f4818-3840x1860.jpg', 'The pool pavilion at Taj Lake Palace.'),
  flautist: taj('b4e18c31afc798f76c231e1969eb14230c4a41b9-3840x1860.jpg', 'A flute player in the courtyard of Taj Lake Palace.'),
  citypalace: wm('74', '20191207_Lake_Pichola%2C_City_Palace%2C_Udaipur%2C_1516_7254.jpg', 'The City Palace above Lake Pichola in Udaipur.', 'Jakub Hałun', 'BY-SA 4.0'),
  jawai: jawai('8631042722024.jpg', 'The main tent and pool at SUJÁN JAWAI.'),
  jawaidusk: jawai('8631032722024.jpg', 'Lanterns around the pool deck at SUJÁN JAWAI at dusk.'),
  leopard: jawai('8630802722024.jpg', 'A leopard resting among granite boulders at Jawai.', '18% 50%'),
  mehrangarh: wm('23', '20191210_Mehrangarh_Fort%2C_Jodhpur_1016_7834.jpg', 'The carved palace walls of Mehrangarh Fort, Jodhpur.', 'Jakub Hałun', 'BY-SA 4.0'),
  raas: at('RAAS Jodhpur', 'https://guide.michelin.com/us/en/hotels-stays/jodhpur/raas-jodhpur-5749', tab)('1468671.jpg', 'The pool at RAAS Jodhpur at dusk, with Mehrangarh Fort lit above it.', '50% 25%'),
  sherbagh: at('SUJÁN Sher Bagh', 'https://thesujanlife.com/sujan-camps/sujan-sher-bagh', 'https://cdn.prod.website-files.com/6848f6d3928e605e28d537dd/')('68db7a69ee67ee35e7eae804_DB8A1884.avif', 'A tented suite under the trees at SUJÁN Sher Bagh.'),
  tiger: wm('8f', '080_Bengal_tiger_in_Ranthambore_National_Park_Photo_by_Giles_Laurent.jpg', 'A Bengal tiger in Ranthambore National Park.', 'Giles Laurent', 'BY-SA 4.0'),
  // Japan
  amantokyo: amanT('2026-05/Aman-Tokyo--Japan---Aman-Spa-swimming-pool--2-.webp?itok=qhVCZVLF', 'The still, dark spa pool at Aman Tokyo.', '50% 88%'),
  amanlobby: amanT('2023-01/Aman%20Tokyo%20-%20Japan%20-%20Lobby.webp?itok=PF9YmOAH', 'The tall lobby at Aman Tokyo.'),
  sensoji: wm('1e', 'Five-storied_Pagoda%2C_Sensoji%2C_Tokyo%2C_20240824_1103_5616.jpg', 'The five-storied pagoda at Senso-ji, Tokyo.', 'Jakub Hałun', 'BY 4.0', '50% 30%'),
  gora: at('Gora Kadan', 'https://guide.michelin.com/us/en/hotels-stays/hakone/gora-kadan-64357-2371', tab)('1384758.jpg', 'A lantern-lit stone path at Gora Kadan.', '50% 40%'),
  gorahall: at('Gora Kadan', 'https://guide.michelin.com/us/en/hotels-stays/hakone/gora-kadan-64357-2371', tab)('1384760.jpg', 'The long timber corridor at Gora Kadan.'),
  ashi: wm('d7', 'Lake_Ashi_%26_Mt_Fuji_%26_Hakone_Shrine.jpg', 'Mount Fuji beyond Lake Ashi and the red gate of Hakone Shrine.', 'Charlie fong', 'BY-SA 4.0'),
  amankyoto: amanK('2025-09/Aman%20Kyoto%2C%20Japan%20-%20Living%20Pavilion%20Exterior%20_Autumn.webp?itok=eSALKRmk', 'The Living Pavilion at Aman Kyoto among autumn trees.'),
  amangarden: amanK('2024-12/aman_kyoto_japan_-_secret_garden.webp?itok=bP8fnmOq', 'Moss-covered stones and a stream in the garden at Aman Kyoto.'),
  torii: wm('0e', 'Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine%2C_Kyoto%2C_Japan.jpg', 'The tunnel of vermilion gates at Fushimi Inari, Kyoto.', 'Basile Morin', 'BY-SA 4.0'),
  arashiyama: { src: 'https://media.hoshinoresorts.com/image/authenticated/s--B33SouFh--/c_crop,w_2788,h_1394,x_0,y_339/c_fill,g_auto,h_600,w_1200/f_auto,q_auto/v1713173020/%E6%98%9F%E3%81%AE%E3%82%84%E4%BA%AC%E9%83%BD_%E8%88%9F_%E6%A1%9C_1.jpg_2_v4qh1i.jpg', alt: 'A wooden boat below cherry blossom on the river at Arashiyama.', credit: 'Hoshinoya Kyoto', source: 'https://hoshinoresorts.com/en/hotels/hoshinoyakyoto/' },
  // New Zealand
  otahuna: { src: 'https://www.americanexpress.com/en-us/travel/discover/photos/102025/2222/1600/House-Daffodils-High.jpg', alt: 'Otahuna Lodge above its daffodil lawns.', credit: 'Otahuna Lodge', source: 'https://www.americanexpress.com/en-fi/travel/discover/property/New-Zealand/Tai-Tapu/Otahuna-Lodge' },
  tekapo: wm('62', 'Church_of_the_Good_Shepherd%2C_Lake_Tekapo%2C_New_Zealand_03.jpg', 'The Church of the Good Shepherd beside Lake Tekapo.', 'Michal Klajban', 'BY-SA 4.0'),
  hooker: wm('dd', 'Valley_of_Hooker_River_02.jpg', 'The Hooker Valley below Aoraki/Mount Cook.', 'Krzysztof Golik', 'BY-SA 4.0'),
  cooktub: cook('818571-outdoors--mt-cook-lakeside-retreat-mount-cook-lakeside-retreat.jpeg', 'A cedar hot tub beside Lake Pukaki under a pink evening sky.', '30% 50%'),
  milford: wm('91', 'Milford_Sound_in_Fiordland_National_Park_12.jpg', 'Milford Sound in Fiordland National Park.', 'Krzysztof Golik', 'BY-SA 4.0'),
  matakauri: matakauri('3b5ef0e5-948a-4da9-ae66-c9a90fcc2bb7/RWNMK_Exterior_Main-Lodge', 'The main lodge at Rosewood Matakauri above Lake Wakatipu.'),
  jetty: matakauri('1dd259f9-ab29-415e-8097-2c92110fb946/RWNMK_Destination_Lake-Jetty_Lifestyle-9', 'Two guests on a speedboat on Lake Wakatipu, with mountains in the haze.', '50% 82%'),
  wakatipu: matakauri('37c70c96-dad8-4f8d-8c78-9aa91b1e086c/RWNMK_3-0_Brand-com_Assets_Destination_Property-Scenic_Aerial-1', 'Lake Wakatipu and the mountains around Rosewood Matakauri from the air.'),
  // Peru
  hotelb: at('Hotel B', 'https://guide.michelin.com/en/hotels-stays/lima/hotel-b-6976', tab)('1695865.jpg', 'The white corner mansion of Hotel B in Barranco, Lima.'),
  solyluna: at('Sol y Luna', 'https://www.scottdunn.com/us/peru/hotels/hotel-sol-y-luna', sd + 'peru/accommodation/hotel-sol-y-luna/')('881747242026jpg.JPG', 'Late sun over the gardens and pool at Sol y Luna.', '60% 50%'),
  moray: wm('a5', 'View_of_Inca_terraces_of_Moray%2C_2018.jpg', 'The circular Inca terraces at Moray.', 'F Delventhal', 'BY 2.0'),
  ruins: belmond('mps/mps-lei-activity-machu-picchu25', 'Machu Picchu seen through tall grass.'),
  sanctuary: belmond('mps/mps-gst-garden08', 'Guests resting in the garden at Sanctuary Lodge.', '50% 80%'),
  hiram: belmond('hbi/hbi-din-restaurant39', 'A passenger at the window of the Hiram Bingham train.'),
  nazarenas: at('Palacio Nazarenas', 'https://www.scottdunn.com/us/peru/hotels/palacio-nazarenas-a-belmond-hotel', 'https://images.scottdunn.com/c_fill,f_auto,q_auto,h_772,w_1920/peru/accommodation/palacio-nazarenas-a-belmond-hotel/')('770559-courtyard-pool-belmond-palacio-nazarenas.jpeg', 'The courtyard pool at Palacio Nazarenas in Cusco.'),
  cusco: wm('09', 'Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_53-56_PAN.jpg', 'The Plaza de Armas in Cusco.', 'Diego Delso', 'BY-SA 4.0'),
  // Thailand
  siam: at('The Siam', 'https://guide.michelin.com/my/en/hotels-stays/bangkok/the-siam-7829', tab)('1420110.jpg', 'The Siam hotel in Bangkok at dusk.'),
  siamcourt: at('The Siam', 'https://guide.michelin.com/my/en/hotels-stays/bangkok/the-siam-7829', tab)('1420114.jpg', 'Hanging ferns over the courtyard at The Siam.'),
  emerald: wm('b5', 'Temple_of_the_Emerald_Buddha.jpg', 'The Temple of the Emerald Buddha in the Grand Palace, Bangkok.', 'Nawit science', 'BY-SA 4.0'),
  suthep: wm('14', '20171106_Wat_Phra_That_Doi_Suthep_0103_DxO.jpg', 'Golden Buddha figures at Wat Phra That Doi Suthep.', 'Jakub Hałun', 'BY-SA 4.0', '50% 14%'),
  mahabhirom: { src: 'https://media.mrandmrssmith.com/image/upload/f_auto/q_auto/t_hyatt_3840_16x9/d_mms-placeholder.jpg/v1701341333/Hero_2_wtzx3s', alt: 'Teak houses reflected in the black pool at Villa Mahabhirom.', credit: 'Villa Mahabhirom', source: 'https://www.hyatt.com/mr-and-mrs-smith/en-US/m0388-villa-mahabhirom' },
  angthong: wm('f9', 'Layers_of_limestone_islands%2C_Ang_Thong_National_Marine_Park.jpg', 'Limestone islands in Ang Thong National Marine Park.', 'Badin Limapornvanich', 'BY-SA 4.0'),
  samuideck: samui(`63,1224${ks}734`, 'A deck above the trees and the bay at Four Seasons Koh Samui.'),
  samuikayak: samui(`198,2138${ks}1002`, 'A yacht and kayaks on green water off Koh Samui.'),
};
