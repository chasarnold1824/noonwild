// Every video on the site. /credits/ is built from this file, so a clip added here is credited automatically.
// A bare path in `vid` is a Pexels file (its first folder is the Pexels video id); full URLs are Wikimedia Commons.
export type Clip = { vid: string; alt?: string; vpos?: string; at?: number; what: string; by: string; page?: string; license?: [string, string] };
const pexels = 'https://videos.pexels.com/video-files/';
const commons = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/';
export const clipSrc = (vid: string) => vid.startsWith('http') ? vid : pexels + vid;
export const pexelsPage = (vid: string) => `https://www.pexels.com/video/${vid.split('/')[0]}/`;

// Homepage carousel, one per expedition
export const tripClips: Record<string, Clip> = {
  'yellowstone': { vid: '3735933/3735933-sd_960_540_24fps.mp4', vpos: '66% 50%', what: 'Bison on the road, Yellowstone', by: '' },
  'galapagos': { vid: commons + 'b/be/Marine_iguana_in_the_Galapagos.webm/Marine_iguana_in_the_Galapagos.webm.1080p.vp9.webm', alt: commons + 'b/be/Marine_iguana_in_the_Galapagos.webm/Marine_iguana_in_the_Galapagos.webm.360p.mpeg4.mov', at: 5, what: 'Marine iguana swimming, Galápagos', by: 'Nobsch', page: 'https://commons.wikimedia.org/wiki/File:Marine_iguana_in_the_Galapagos.webm', license: ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'] },
  'japan': { vid: '20666881/20666881-hd_720_1280_60fps.mp4', what: 'The gates at Fushimi Inari, Kyoto', by: '' },
  'south-africa': { vid: '18197398/18197398-sd_960_540_30fps.mp4', vpos: '40% 50%', what: 'Elephants at the water', by: '' },
  'iceland': { vid: '34492362/14614694_960_540_30fps.mp4', what: 'Glacier ice, Iceland', by: '' },
  'india': { vid: '30214834/12953737_960_540_60fps.mp4', vpos: '66% 50%', what: 'A Bengal tiger on a forest road', by: 'Bharath Kumar Venkatesh' },
  'bali-sumba': { vid: '29781865/12797147_960_540_30fps.mp4', what: 'Rice terraces from the air, Bali', by: '' },
  'antarctica': { vid: commons + '8/8f/Life_in_the_Colony.ogv/Life_in_the_Colony.ogv.1080p.vp9.webm', alt: commons + '8/8f/Life_in_the_Colony.ogv/Life_in_the_Colony.ogv.360p.mpeg4.mov', what: 'Emperor penguins and a chick', by: 'Christopher Michel', page: 'https://commons.wikimedia.org/wiki/File:Life_in_the_Colony.ogv', license: ['CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'] },
  'peru': { vid: '29604765/12740964_960_540_30fps.mp4', vpos: '70% 50%', what: 'Machu Picchu from the air', by: 'Lost Souls NV' },
  'bhutan': { vid: commons + '8/8a/Ethnic_Festival_in_Paro_%28Bhutan%29_2.webm/Ethnic_Festival_in_Paro_%28Bhutan%29_2.webm.480p.vp9.webm', alt: commons + '8/8a/Ethnic_Festival_in_Paro_%28Bhutan%29_2.webm/Ethnic_Festival_in_Paro_%28Bhutan%29_2.webm.360p.mpeg4.mov', what: 'Masked dancers at a festival in Paro', by: 'Виктор Пинчук', page: 'https://commons.wikimedia.org/wiki/File:Ethnic_Festival_in_Paro_(Bhutan)_2.webm', license: ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'] },
  'new-zealand': { vid: '19714337/19714337-hd_1080_1920_30fps.mp4', what: 'The road to Aoraki/Mount Cook', by: 'Ravish Maqsood' },
  'thailand': { vid: '17444271/17444271-sd_540_720_30fps.mp4', what: 'An elephant, Thailand', by: 'Francesco Attilio Alice' },
};

// Homepage film (pexels.com/license)
export const montageClips: { src: string; at: number }[] = [
  { src: '38750356/16464950_1280_720_60fps.mp4', at: 2 },
  { src: '39730323/16941596_1280_720_30fps.mp4', at: 2 },
  { src: '13402251/13402251-hd_1280_720_25fps.mp4', at: 2 },
  { src: '29171868/12597608_1280_720_30fps.mp4', at: 1 },
  { src: '5699039/5699039-hd_1280_720_25fps.mp4', at: 2 },
  { src: '35646306/15106051_1280_720_30fps.mp4', at: 2 },
  { src: '11236995/11236995-hd_1280_720_30fps.mp4', at: 2 },
  { src: '36867544/15619023_1280_720_30fps.mp4', at: 1 },
  { src: '18680289/18680289-hd_1280_720_25fps.mp4', at: 3 },
  { src: '28549037/12417116_1280_720_25fps.mp4', at: 2 },
  { src: '39664522/16908283_1280_720_60fps.mp4', at: 2 },
  { src: '6299773/6299773-hd_1280_720_30fps.mp4', at: 1 },
  { src: '8849306/8849306-hd_1280_720_24fps.mp4', at: 2 },
  { src: '39157033/16662850_1280_720_25fps.mp4', at: 1 },
  { src: '16106215/16106215-hd_1280_720_60fps.mp4', at: 2 },
  { src: '29632693/12750545_1280_720_25fps.mp4', at: 2 },
  { src: '14556448/14556448-hd_1280_720_30fps.mp4', at: 1 },
  { src: '4022224/4022224-hd_1280_720_50fps.mp4', at: 2 },
  { src: '17075145/17075145-hd_1280_720_30fps.mp4', at: 2 },
  { src: '11971111/11971111-hd_1280_720_30fps.mp4', at: 2 },
  { src: '17983734/17983734-hd_1280_720_30fps.mp4', at: 6 },
  { src: '39514343/16833996_1280_720_30fps.mp4', at: 2 },
  { src: '31280471/13358079_1280_720_25fps.mp4', at: 1 },
  { src: '35728732/15142595_1280_720_60fps.mp4', at: 3 },
  { src: '39576516/16868146_1280_720_30fps.mp4', at: 1 },
];
