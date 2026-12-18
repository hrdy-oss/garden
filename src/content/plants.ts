import type { Plant } from '../types/content'
import { IMG } from './media'

/**
 * Illustrative preview profiles for the botanical directory UI.
 * These are general horticultural references, not an inventory of the school garden.
 */
export const PLANTS: Plant[] = [
  {
    slug: 'monstera-deliciosa',
    name: 'Swiss Cheese Plant',
    scientificName: 'Monstera deliciosa',
    family: 'Araceae',
    origin: 'Southern Mexico to Panama',
    category: 'ornamental',
    shortDescription:
      'A bold tropical climber recognised by its glossy, naturally split leaves.',
    description:
      'Monstera deliciosa is an evergreen climbing aroid from humid forests, where it uses aerial roots to scale tree trunks toward filtered light. Its iconic leaf fenestrations develop as the plant matures, making it a living lesson in plant form and adaptation. In a school garden it is best grown in bright, sheltered shade with room to climb.',
    image: {
      src: IMG.monsteraWhite,
      alt: 'Illustrative photo of a Monstera deliciosa plant with split green leaves',
      focal: 'center 40%',
      illustrative: true,
    },
    benefits: [
      'Striking ornamental foliage for shaded corners',
      'Demonstrates climbing adaptation and aerial roots',
      'Easy to propagate from a healthy stem cutting',
    ],
    care: {
      light:
        'Bright, indirect light. Morning sun is welcome, but harsh afternoon sun can scorch the leaves.',
      water:
        'Water when the top 2–3 cm of potting mix feels dry. Reduce watering in cooler weather.',
      soil:
        'Airy, well-draining mix with bark or coco chips. A pot with drainage is essential.',
      maintenance:
        'Wipe dusty leaves, offer a moss pole or trellis, and prune stray stems in spring.',
    },
    featured: true,
  },
  {
    slug: 'calathea-roseopicta',
    name: 'Rose-painted Calathea',
    scientificName: 'Calathea roseopicta',
    family: 'Marantaceae',
    origin: 'Tropical South America',
    category: 'ornamental',
    shortDescription:
      'A low-growing foliage plant with painted leaves that fold at night.',
    description:
      'Calathea roseopicta, also listed as Goeppertia roseopicta, is prized for its oval leaves patterned in silver, cream and deep green with burgundy undersides. It grows on the shaded forest floor, so steady humidity and gentle light matter more than direct sun. Its daily leaf movement, often called nyctinasty, makes it a favourite for observation.',
    image: {
      src: IMG.calathea,
      alt: 'Illustrative photo of Calathea roseopicta with striped leaves in a pot',
      focal: 'center 50%',
      illustrative: true,
    },
    benefits: [
      'Decorative patterned foliage for shady spaces',
      'Encourages close observation of daily leaf movement',
      'Useful for teaching humidity and shelter needs',
    ],
    care: {
      light:
        'Medium to bright indirect light. Keep away from direct midday sun, which fades the leaf pattern.',
      water:
        'Keep the mix lightly moist like a wrung-out sponge. Avoid letting the pot sit in water.',
      soil:
        'A moisture-retentive but draining mix with peat or coco coir and perlite.',
      maintenance:
        'Raise humidity with grouped plants, trim crisp edges, and repot every one to two years.',
    },
  },
  {
    slug: 'hibiscus-rosa-sinensis',
    name: 'Chinese Hibiscus',
    scientificName: 'Hibiscus rosa-sinensis',
    family: 'Malvaceae',
    origin: 'Tropical Asia',
    category: 'flowering',
    shortDescription:
      'A sun-loving shrub with glossy leaves and bold, trumpet-shaped blooms.',
    description:
      'Hibiscus rosa-sinensis is a tropical evergreen shrub grown for its large, five-petalled flowers and long projecting staminal column. Each bloom lasts only a day or two, yet a healthy plant produces a steady succession through the warmer months. It is an excellent garden subject for studying pollination and the value of regular pruning.',
    image: {
      src: IMG.hibiscusRed,
      alt: 'Illustrative photo of a vivid red Hibiscus rosa-sinensis flower among green leaves',
      focal: 'center 50%',
      illustrative: true,
    },
    benefits: [
      'Bright flowers over a long warm season',
      'Nectar source for butterflies and sunbirds',
      'Responds clearly to pruning and feeding',
    ],
    care: {
      light:
        'Full sun for at least six hours a day produces the strongest flowering display.',
      water:
        'Water deeply and regularly in hot weather. Keep the root ball evenly moist, never waterlogged.',
      soil:
        'Fertile, well-drained loam or potting mix rich in organic matter.',
      maintenance:
        'Prune lightly after each flush of flowers to shape the shrub and encourage new flowering wood.',
    },
    featured: true,
  },
  {
    slug: 'bougainvillea-spectabilis',
    name: 'Great Bougainvillea',
    scientificName: 'Bougainvillea spectabilis',
    family: 'Nyctaginaceae',
    origin: 'South America',
    category: 'flowering',
    shortDescription:
      'A vigorous woody climber whose vivid colour comes from papery bracts.',
    description:
      'Bougainvillea spectabilis scrambles over fences and walls with thorny stems and dense clusters of magenta, purple or pink bracts. The true flowers are small and creamy, tucked inside those showy bracts. It flowers best in full sun and well-drained soil, and it is a practical example of how a plant can thrive on modest rainfall.',
    image: {
      src: IMG.bougainvillea,
      alt: 'Illustrative close-up of magenta Bougainvillea spectabilis bracts and small white flowers',
      focal: 'center 50%',
      illustrative: true,
    },
    benefits: [
      'Long-lasting tropical colour on walls and pergolas',
      'Drought-tolerant once established',
      'Shows the difference between bracts and true flowers',
    ],
    care: {
      light:
        'Full sun all day for the heaviest flowering. Shade produces mostly leafy growth.',
      water:
        'Water regularly while young; once established, let the soil dry slightly between deep waterings.',
      soil:
        'Well-drained, even gritty soil. Avoid rich mixes that encourage leaves over flowers.',
      maintenance:
        'Train stems early, prune after flowering, and wear gloves around the thorns.',
    },
  },
  {
    slug: 'aloe-vera',
    name: 'Aloe Vera',
    scientificName: 'Aloe vera',
    family: 'Asphodelaceae',
    origin: 'Arabian Peninsula',
    category: 'medicinal',
    shortDescription:
      'A stemless succulent with thick, serrated leaves that store water and gel.',
    description:
      'Aloe vera forms rosettes of fleshy, toothed leaves adapted to long dry spells. The clear inner gel has a long history of traditional topical use, while the yellow sap just beneath the skin is bitter and should not be confused with it. In the school garden, aloe is a tough, sun-loving plant that teaches water storage and careful handling.',
    image: {
      src: IMG.aloeVera,
      alt: 'Illustrative close-up of Aloe vera with thick serrated leaves',
      focal: 'center 50%',
      illustrative: true,
    },
    benefits: [
      'Clear example of succulent water storage',
      'Thrives in bright, dry positions with little care',
      'Produces offsets that are easy to share and pot on',
    ],
    care: {
      light:
        'Bright light with several hours of gentle sun. Acclimatise plants gradually to strong midday sun.',
      water:
        'Soak thoroughly, then let the mix dry almost completely. Water sparingly in cool, cloudy weather.',
      soil:
        'Gritty, fast-draining cactus or succulent mix in a terracotta or draining pot.',
      maintenance:
        'Remove dead lower leaves, separate crowded offsets in spring, and keep water out of the crown.',
    },
  },
  {
    slug: 'ocimum-basilicum',
    name: 'Sweet Basil',
    scientificName: 'Ocimum basilicum',
    family: 'Lamiaceae',
    origin: 'Tropical Asia and Africa',
    category: 'medicinal',
    shortDescription:
      'A fragrant annual herb with soft leaves used in cooking and traditional remedies.',
    description:
      'Sweet basil is a fast-growing herb in the mint family, with aromatic oils held in tiny glands on its leaves. It is grown for culinary use and has a place in traditional herbal practice, though it should not replace professional medical advice. Regular picking keeps plants bushy and delays the shift toward flowering and seed.',
    image: {
      src: IMG.basil,
      alt: 'Illustrative photo of lush green Ocimum basilicum leaves',
      focal: 'center 50%',
      illustrative: true,
    },
    benefits: [
      'Aromatic leaves for culinary and learning activities',
      'Fast growth gives quick feedback to young growers',
      'Flowers attract small pollinators when left to bloom',
    ],
    care: {
      light:
        'Full sun for at least six hours, with some afternoon shade in very hot climates.',
      water:
        'Keep soil consistently moist but not soggy. Dry soil quickly causes wilting and bolting.',
      soil:
        'Rich, well-drained soil or potting mix with compost.',
      maintenance:
        'Pinch out flower buds and tips every few weeks to keep the plant leafy and productive.',
    },
  },
  {
    slug: 'musa-paradisiaca',
    name: 'Plantain',
    scientificName: 'Musa paradisiaca',
    family: 'Musaceae',
    origin: 'Southeast Asia',
    category: 'fruit',
    shortDescription:
      'A large tropical herb with sweeping leaves and clusters of starchy fruit.',
    description:
      'Bananas and plantains are giant herbaceous plants rather than true woody trees. Musa paradisiaca produces a tall pseudostem of overlapping leaf sheaths and a hanging bunch of fruit that develops from the female flowers. The plant gives the garden a bold tropical canopy and provides excellent material for studying leaf structure and vegetative propagation.',
    image: {
      src: IMG.bananaBunch,
      alt: 'Illustrative photo of a bunch of green plantain bananas hanging on the plant',
      focal: 'center 45%',
      illustrative: true,
    },
    benefits: [
      'Nutritious starchy fruit for cooking when mature',
      'Broad leaves create shade and add tropical structure',
      'Produces suckers that can be shared as new plants',
    ],
    care: {
      light:
        'Full sun for most of the day; shelter from strong winds that shred the leaves.',
      water:
        'Needs plenty of water in warm weather. Keep soil evenly moist and mulch well.',
      soil:
        'Deep, fertile, well-drained soil with generous organic matter.',
      maintenance:
        'Remove dry leaves, cut spent stems after fruiting, and keep only one or two strong suckers per clump.',
    },
  },
  {
    slug: 'carica-papaya',
    name: 'Papaya',
    scientificName: 'Carica papaya',
    family: 'Caricaceae',
    origin: 'Tropical America',
    category: 'fruit',
    shortDescription:
      'A fast-growing tropical plant with a crown of lobed leaves and melon-like fruit.',
    description:
      'Carica papaya grows quickly from seed into a palm-like plant topped with large, deeply lobed leaves. Although it looks like a tree, the trunk is soft and herbaceous. Fruit develops close to the stem and ripens from green to yellow or orange, making papaya a rewarding subject for lessons on pollination, harvest and garden productivity.',
    image: {
      src: IMG.papayaTree,
      alt: 'Illustrative view of a papaya plant with green fruit clustered along the stem',
      focal: 'center 45%',
      illustrative: true,
    },
    benefits: [
      'Fresh ripe fruit rich in vitamin C and carotenoids',
      'Very fast growth from seed',
      'Unusual trunk and leaf structure for botanical study',
    ],
    care: {
      light:
        'Full sun with warmth and protection from strong wind.',
      water:
        'Water regularly and deeply in dry spells. Good drainage is essential to prevent root rot.',
      soil:
        'Fertile, well-drained sandy loam with compost and a slightly acidic to neutral pH.',
      maintenance:
        'Mulch around the base, remove yellowing leaves, and feed lightly every few weeks during active growth.',
    },
  },
  {
    slug: 'swietenia-mahagoni',
    name: 'West Indian Mahogany',
    scientificName: 'Swietenia mahagoni',
    family: 'Meliaceae',
    origin: 'Caribbean and southern Florida',
    category: 'shade-trees',
    shortDescription:
      'A stately tropical tree with a rounded crown and handsome evergreen foliage.',
    description:
      'Swietenia mahagoni is a valuable hardwood tree with a spreading, dome-shaped canopy of glossy green leaves. It is tolerant of coastal conditions and, once established, needs little watering. Planted where it has room to mature, it offers shade, bird habitat and a long-term lesson in why trees deserve careful placement.',
    image: {
      src: IMG.mahogany,
      alt: 'Illustrative photo of a broad-canopied Swietenia mahagoni tree',
      focal: 'center 55%',
      illustrative: true,
    },
    benefits: [
      'Dense shade canopy for school grounds',
      'Habitat and food for birds and insects',
      'Long-lived tree for intergenerational planting projects',
    ],
    care: {
      light:
        'Full sun to light shade; young trees benefit from shelter from strong wind.',
      water:
        'Water young trees regularly for the first year or two; established trees tolerate dry spells.',
      soil:
        'Well-drained loam, sand or limestone-derived soil.',
      maintenance:
        'Prune only dead or crossing branches when young, and give the trunk plenty of room to spread.',
    },
  },
  {
    slug: 'terminalia-catappa',
    name: 'Tropical Almond',
    scientificName: 'Terminalia catappa',
    family: 'Combretaceae',
    origin: 'Tropical Asia to the Pacific',
    category: 'shade-trees',
    shortDescription:
      'A coastal shade tree with tiered branches and large leaves that turn red before falling.',
    description:
      'Terminalia catappa is a fast-growing coastal tree with a striking pagoda-like branching habit. Its large obovate leaves turn shades of pink, red and copper before dropping, giving a seasonal display in a tropical garden. It tolerates salt and wind, making it a dependable shade tree in exposed sites.',
    image: {
      src: IMG.terminalia,
      alt: 'Illustrative photo of a mature Terminalia catappa tree with a spreading canopy',
      focal: 'center 50%',
      illustrative: true,
    },
    benefits: [
      'Generous shade with an architectural branching pattern',
      'Tolerates coastal wind and salt spray',
      'Colorful leaf drop provides seasonal interest',
    ],
    care: {
      light:
        'Full sun for a strong, symmetrical crown.',
      water:
        'Moderate water while establishing; mature trees survive on rainfall in most tropical areas.',
      soil:
        'Sandy, well-drained soil; tolerates poor and slightly saline soils.',
      maintenance:
        'Remove dead or low branches, and rake fallen fruit and leaves if the tree overhangs paths.',
    },
  },
  {
    slug: 'nephrolepis-exaltata',
    name: 'Boston Fern',
    scientificName: 'Nephrolepis exaltata',
    family: 'Nephrolepidaceae',
    origin: 'Tropical Americas',
    category: 'other',
    shortDescription:
      'A lush fern with arching, feathery fronds that love humid shade.',
    description:
      'Nephrolepis exaltata produces rosettes of long, finely divided fronds that arch gracefully from a central crown. It grows naturally in humid, shaded places and makes a useful indicator of local moisture and shelter. Boston fern is also a good subject for teaching how ferns reproduce by spores rather than flowers.',
    image: {
      src: IMG.bostonFern,
      alt: 'Illustrative photo of a lush Nephrolepis exaltata fern with arching fronds',
      focal: 'center 50%',
      illustrative: true,
    },
    benefits: [
      'Soft, cascading texture for shaded beds and baskets',
      'Evergreen presence in humid, frost-free gardens',
      'Shows spore-bearing fronds and rhizome growth',
    ],
    care: {
      light:
        'Bright indirect light or filtered morning sun. Protect from hot afternoon rays.',
      water:
        'Keep the root ball evenly moist. Never leave it bone dry or standing in water.',
      soil:
        'Rich, well-drained mix with plenty of organic matter; a hanging basket works well.',
      maintenance:
        'Trim browned fronds at the base, raise humidity around the plant, and divide crowded crowns.',
    },
  },
  {
    slug: 'heliconia-psittacorum',
    name: 'Parrot’s Beak Heliconia',
    scientificName: 'Heliconia psittacorum',
    family: 'Heliconiaceae',
    origin: 'Tropical South America and the Caribbean',
    category: 'other',
    shortDescription:
      'A tropical rhizomatous plant with vivid orange bracts shaped like parrot beaks.',
    description:
      'Heliconia psittacorum brings a bold tropical accent to sheltered garden beds, sending up slender stems topped with orange and yellow bracts. It spreads slowly by rhizomes and prefers rich, moist soil. In warm climates it flowers for much of the year, and the colorful bracts are a memorable example of modified leaves.',
    image: {
      src: IMG.heliconia,
      alt: 'Illustrative photo of bright orange and yellow Heliconia psittacorum bracts',
      focal: 'center 45%',
      illustrative: true,
    },
    benefits: [
      'Vivid tropical colour over a long season',
      'Attracts hummingbirds where they occur',
      'Useful for teaching rhizome growth and bract function',
    ],
    care: {
      light:
        'Full morning sun to light afternoon shade; the strongest sun is best avoided in dry heat.',
      water:
        'Keep soil consistently moist. Mulching helps hold moisture around the rhizomes.',
      soil:
        'Rich, well-drained soil with compost or aged manure.',
      maintenance:
        'Cut old flowering stems to the ground and divide clumps when they become overcrowded.',
    },
  },
]

export const getPlant = (slug: string) => PLANTS.find((plant) => plant.slug === slug)

export const getRelatedPlants = (plant: Plant, count = 3) => {
  const sameCategory = PLANTS.filter(
    (item) => item.slug !== plant.slug && item.category === plant.category,
  )
  const others = PLANTS.filter(
    (item) => item.slug !== plant.slug && item.category !== plant.category,
  )
  return [...sameCategory, ...others].slice(0, count)
}
