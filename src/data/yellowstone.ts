// Winter Wolves & Geysers: the scroll-driven map. Coordinates are pixels on /img/maps/ys-base.jpg (3840 x 2160).
export const legs = {
  "a": "M1492.1 324.9C1525.9 341.7 1616.8 402.1 1694.9 425.7C1772.9 449.2 1916.0 433.6 1960.2 466.2C2004.5 498.8 1985.9 555.1 1960.3 621.1C1934.7 687.1 1832.3 821.8 1806.7 861.9",
  "b": "M1806.7 861.9C1802.6 886.8 1774.7 957.5 1782.1 1011.0C1789.4 1064.6 1838.7 1144.0 1850.9 1183.2C1863.0 1222.4 1854.2 1235.8 1854.9 1246.3",
  "c": "M1854.9 1246.3C1892.9 1258.7 2019.2 1306.5 2083.0 1320.7C2146.9 1334.9 2212.1 1329.8 2238.0 1331.6",
  "d": "M1854.9 1246.3C1850.8 1270.2 1830.3 1342.8 1830.2 1389.7C1830.2 1436.5 1858.7 1489.1 1854.6 1527.4C1850.4 1565.6 1827.2 1602.9 1805.4 1619.1C1783.5 1635.3 1733.1 1605.5 1723.5 1624.6C1713.9 1643.7 1743.7 1698.3 1747.7 1733.6C1751.8 1769.0 1747.5 1819.7 1747.5 1836.9",
  "e": "M1747.5 1836.9C1747.5 1819.7 1751.8 1769.0 1747.7 1733.6C1743.7 1698.3 1746.6 1644.8 1723.5 1624.6C1700.3 1604.4 1641.6 1615.7 1608.9 1612.7C1576.1 1609.7 1540.7 1607.6 1527.0 1606.5",
  "f": "M1527.0 1606.5C1524.5 1570.2 1525.1 1463.1 1512.0 1388.5C1498.9 1313.8 1466.8 1235.2 1448.4 1158.6C1429.9 1082.0 1434.7 979.8 1401.4 928.8C1368.0 877.9 1273.7 865.5 1248.2 852.9",
  "g": "M1248.2 852.9C1275.1 861.7 1381.1 941.1 1409.7 905.9C1438.3 870.8 1415.2 720.5 1419.8 642.1C1424.4 563.8 1425.4 488.6 1437.5 435.8C1449.5 382.9 1483.0 343.3 1492.1 324.9"
};
export const pts = {"BZN": [1492.1, 324.9], "SAGE": [1806.7, 861.9], "GARD": [1850.9, 1183.2], "MAM": [1854.9, 1246.3], "LAMAR": [2238.0, 1331.6], "OF": [1747.5, 1836.9], "WY": [1527.0, 1606.5], "BS": [1248.2, 852.9]};
// cam: centre x, y, zoom (1 = the whole map fills the screen), tilt in degrees
export const days = [
  { n: 'Day 1', t: 'Arrive in Montana.', p: 'Fly into Bozeman and drive about an hour to Sage Lodge, on the Yellowstone River in Paradise Valley.', stay: 'Sage Lodge', leg: 'a', cam: [1770, 640, 1.95, 26], img: 'sagelobby' },
  { n: 'Day 2', t: 'Wolves at dawn.', p: 'Out before first light with a Sage Lodge naturalist for the Lamar Valley, where the packs are most often seen. Sightings are never guaranteed. Bison, elk and bighorn are likely company.', stay: 'Sage Lodge', meals: 'Breakfast, lunch', leg: 'bc', cam: [2130, 1170, 1.95, 38], img: 'pack' },
  { n: 'Day 3', t: 'Mammoth in the snow.', p: 'The frozen terraces of Mammoth Hot Springs, then a soak back at the lodge. Or add a second wolf morning, a snowshoe or a ski tour.', stay: 'Sage Lodge', meals: 'Breakfast', leg: '', cam: [1700, 1170, 2.5, 34], img: 'mammoth' },
  { n: 'Day 4', t: 'By snowcoach into the park.', p: 'At Gardiner you trade the car for a heated snowcoach, and the closed winter road carries you south to Old Faithful.', stay: 'Old Faithful Snow Lodge', meals: 'Breakfast, dinner', leg: 'd', cam: [1700, 1560, 2.2, 36], img: 'snowcoach' },
  { n: 'Day 5', t: 'Geysers under snow.', p: 'Snowshoe or ski the Upper Geyser Basin while Old Faithful goes up into the cold air.', stay: 'Old Faithful Snow Lodge', meals: 'Breakfast, dinner', leg: '', cam: [1720, 1760, 2.7, 30], img: 'oldfaithful' },
  { n: 'Day 6', t: 'Out to the mountains.', p: 'Snowcoach to West Yellowstone, then about an hour by road to One&Only Moonlight Basin in Big Sky.', stay: 'One&Only Moonlight Basin', meals: 'Breakfast, dinner', leg: 'ef', cam: [1380, 1230, 1.95, 36] },
  { n: 'Day 7', t: 'Big Sky, your way.', p: 'Ski Lone Peak, take a sleigh ride, or give the day to the spa. Farewell dinner.', stay: 'One&Only Moonlight Basin', meals: 'Breakfast, dinner', leg: '', cam: [1250, 880, 2.5, 32], img: 'gondola' },
  { n: 'Day 8', t: 'Home, slowly.', p: 'About an hour back to Bozeman for your flight.', meals: 'Breakfast', leg: 'g', cam: [1600, 1090, 1.14, 0] },
] as { n: string; t: string; p: string; stay?: string; meals?: string; leg: string; cam: number[]; img?: string }[];
