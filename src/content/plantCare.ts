import type { CareTopic } from '../types/content'
import { IMG } from './media'

export const CARE_TOPICS: CareTopic[] = [
  {
    slug: 'light',
    number: '01',
    title: 'Read the light.',
    italicWord: 'light.',
    summary:
      'Every plant is adapted to a particular quality of light. Learning to read a spot before planting saves months of guessing.',
    image: {
      src: IMG.yellowFlowers,
      alt: 'Illustrative photo of flowers in bright sunlight',
      focal: 'center 45%',
      illustrative: true,
    },
    tips: [
      'Know the difference between direct sun, bright indirect light and deep shade.',
      'Watch how shadows move across the garden at morning, noon and afternoon.',
      'Match the plant to the spot instead of forcing the plant to adapt.',
      'Rotate potted plants a quarter turn each week for even growth.',
    ],
  },
  {
    slug: 'water',
    number: '02',
    title: 'Water with attention.',
    italicWord: 'attention.',
    summary:
      'Overwatering causes more houseplant losses than underwatering. Check the soil before the watering can comes out.',
    image: {
      src: IMG.seedlings,
      alt: 'Illustrative photo of young seedlings growing in a propagation tray',
      focal: 'center 50%',
      illustrative: true,
    },
    tips: [
      'Test the mix with a finger or wooden stick before watering.',
      'Water deeply until it drains, then wait until the top layer begins to dry.',
      'Water in the morning so leaves can dry before evening.',
      'Empty saucers and cachepots; roots need air as much as moisture.',
    ],
  },
  {
    slug: 'soil',
    number: '03',
    title: 'Start with the soil.',
    italicWord: 'soil.',
    summary:
      'Roots breathe, drink and anchor in the space between soil particles. Structure and drainage are the quiet foundation of plant health.',
    image: {
      src: IMG.soilScoop,
      alt: 'Illustrative photo of a trowel and dark soil ready for planting',
      focal: 'center 50%',
      illustrative: true,
    },
    tips: [
      'Choose a mix that holds moisture without staying soggy.',
      'Add compost or leaf mould to improve structure and life in the soil.',
      'Mulch the surface to slow evaporation and protect roots from heat.',
      'Repot when roots circle the base or emerge from the drainage holes.',
    ],
  },
  {
    slug: 'maintenance',
    number: '04',
    title: 'Tend and observe.',
    italicWord: 'observe.',
    summary:
      'Most care happens in small, regular acts: a wipe, a pinch, a check under a leaf. Frequency matters more than intensity.',
    image: {
      src: IMG.shelfPlants,
      alt: 'Illustrative photo of potted plants arranged on shelves',
      focal: 'center 50%',
      illustrative: true,
    },
    tips: [
      'Inspect leaf undersides and stems weekly for pests or disease.',
      'Pinch growing tips and remove spent flowers to encourage fresh growth.',
      'Clean leaves gently so they can capture light efficiently.',
      'Clean secateurs between plants to avoid spreading problems.',
    ],
  },
]

export const CARE_PRINCIPLES = [
  {
    number: '01',
    title: 'Observe before acting',
    text: 'Look at new growth, leaf colour and soil moisture before changing anything.',
  },
  {
    number: '02',
    title: 'Right plant, right place',
    text: 'Choose species that already suit the light, water and space you can offer.',
  },
  {
    number: '03',
    title: 'Feed the soil',
    text: 'Compost and mulch do more for long-term health than quick fixes.',
  },
  {
    number: '04',
    title: 'Water the roots',
    text: 'Aim for even, deep moisture rather than a strict calendar.',
  },
]
