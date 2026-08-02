/**
 * Photography of the temple. Files live in public/images and are pre-sized —
 * `images.unoptimized` is on for the static export, so Next does not resize at
 * build time. Replace a file at the same dimensions to swap a picture.
 */
export const images = {
  kirtan: {
    src: "/images/temple-kirtan.webp",
    width: 2200,
    height: 1467,
    alt: "Devotees seated on the temple floor during kirtan, with the altar to the right"
  },
  altarWorship: {
    src: "/images/altar-worship.webp",
    width: 1600,
    height: 1067,
    alt: "A priest offering worship at the deity altar"
  },
  altarDeities: {
    src: "/images/altar-deities.webp",
    width: 1600,
    height: 1067,
    alt: "The temple altar seen through carved marble arches"
  },
  prabhupada: {
    src: "/images/prabhupada-shrine.webp",
    width: 867,
    height: 1300,
    alt: "The murti of Srila Prabhupada seated in a carved marble shrine"
  },
  harmonium: {
    src: "/images/harmonium.webp",
    width: 867,
    height: 1300,
    alt: "A devotee playing harmonium and singing at a microphone"
  },
  gathering: {
    src: "/images/temple-gathering.webp",
    width: 1600,
    height: 1067,
    alt: "The community gathered on the temple floor for class"
  },
  giftShop: {
    src: "/images/gift-shop.webp",
    width: 1500,
    height: 1000,
    alt: "The temple gift shop entrance surrounded by tropical planting"
  },
  garden: {
    src: "/images/garden-courtyard.webp",
    width: 1500,
    height: 1000,
    alt: "The garden courtyard with shaded tables where prasadam is taken"
  },
  seated: {
    src: "/images/devotees-seated.webp",
    width: 1500,
    height: 1000,
    alt: "Devotees seated together listening during a temple programme"
  },
  rathaYatra: {
    src: "/images/ratha-yatra.webp",
    width: 547,
    height: 365,
    alt: "Devotees pulling the Jagannatha chariot through the street at Miami Ratha Yatra"
  },
  omPots: {
    src: "/images/om-pots.webp",
    width: 1200,
    height: 800,
    alt: "Hand-painted clay pots decorated with the om symbol"
  }
} as const;

export type TempleImage = (typeof images)[keyof typeof images];
