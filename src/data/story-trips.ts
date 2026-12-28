// Which stories belong to which expedition. New stories say so themselves with `trip:` in their front matter.
import { expeditions } from './expeditions';
// Stories written before the `trip` field existed.
export const olderTrips: Record<string, string> = {
  'machu-picchu-hotels-agustin-lizarraga': 'peru', 'table-mountain-cape-town-lady-anne-barnard': 'south-africa',
  'kruger-national-park-train-on-the-bridge-stevenson-hamilton': 'south-africa', 'bhutan-glory-butterfly-ludlow-sherriff': 'bhutan', 'milford-track-donald-sutherland': 'new-zealand',
  'kanha-tiger-safari-george-schaller': 'india', 'kumano-kodo-japan-minakata-kumagusu': 'japan',
};
/** The trip whose page lists this story, or undefined. Only stories set in the same place as the trip count. */
export const tripOf = (id: string, trip?: string) => trip ?? olderTrips[id] ?? expeditions.find(e => e.story === id)?.slug;
