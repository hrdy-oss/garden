const unsplash = (id: string, width = 1400, quality = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`

const pexels = (id: number, width = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`

const wikimedia = (path: string, file: string, width = 960) =>
  `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/${file}/${width}px-${file}`

/**
 * Development photography only. Every entry here is illustrative botanical stock.
 * Replace with verified SMK Negeri 1 Adiwerna media before official publication.
 */
export const IMG = {
  // Editorial scenes & atmosphere (Unsplash)
  gardenPath: unsplash('photo-1585320806297-9794b3e4eeae', 2400, 85),
  greenhouseLeaves: unsplash('photo-1470058869958-2a77ade41c02', 1600),
  foliageDark: unsplash('photo-1518531933037-91b2f5f229cc', 1200),
  yellowFlowers: unsplash('photo-1490750967868-88aa4486c946', 1200),
  forestLight: unsplash('photo-1441974231531-c6227db76b6e', 1600),
  acaciaTree: unsplash('photo-1502082553048-f009c37129b9', 1200),
  cactusPot: unsplash('photo-1459411552884-841db9b3cc2a', 1000),
  fernClose: unsplash('photo-1497250681960-ef046c08a56e', 1200),
  monsteraInterior: unsplash('photo-1545241047-6083a3684587', 1200),
  monsteraWhite: unsplash('photo-1614594975525-e45190c55d0b', 1200),
  seedlings: unsplash('photo-1466692476868-aef1dfb1e735', 1200),
  soilScoop: unsplash('photo-1416879595882-3373a0480b5b', 1200),
  shelfPlants: unsplash('photo-1521334884684-d80222895322', 1200),
  smallPlant: unsplash('photo-1512428813834-c702c7702b78', 1000),
  tulip: unsplash('photo-1520763185298-1b434c919102', 1000),
  gardenBlur: unsplash('photo-1444392061186-9fc38f84f726', 1600),

  // Species-focused botanical references (Pexels / Wikimedia Commons)
  hibiscusPink: pexels(10147783, 1400),
  hibiscusRed: wikimedia('2/21', 'Hibiscus_Brilliant.jpg'),
  aloeVera: pexels(11379482, 1200),
  bananaBunch: pexels(29197085, 1200),
  papayaTree: pexels(4825665, 1200),
  bougainvillea: wikimedia(
    'a/ae',
    'Starr_030418-0061_Bougainvillea_spectabilis.jpg',
  ),
  basil: wikimedia('9/97', 'Ocimum_basilicum_8zz.jpg'),
  mahogany: wikimedia('b/b7', 'Tree_in_new_leaves_I_IMG_6222.jpg'),
  terminalia: wikimedia(
    '7/7a',
    'Terminalia_catappa_tree_in_the_United_Arab_Emirates.jpg',
  ),
  calathea: wikimedia('b/bc', 'Calathea_roseopicta_a1.jpg'),
  bostonFern: wikimedia(
    'c/c2',
    'Helecho_de_Boston_%28Nephrolepis_exaltata%29.jpg',
  ),
  heliconia: wikimedia('5/51', 'Heliconia_psittacorum_01.JPG'),
} as const
