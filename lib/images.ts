/**
 * Photography of the temple. Files live in public/images and are pre-sized —
 * `images.unoptimized` is on for the static export, so Next does not resize at
 * build time. Replace a file at the same dimensions to swap a picture.
 *
 * Because `unoptimized` bypasses the image loader, Next does NOT prepend
 * `basePath` to these paths the way it does for CSS and JS. Under a GitHub Pages
 * project URL that means every photo 404s, so the prefix is applied here instead.
 * `NEXT_PUBLIC_BASE_PATH` is set from `basePath` in next.config.ts.
 */
const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Source = { file: string; width: number; height: number; alt: string };

function image({ file, width, height, alt }: Source) {
  return { src: `${prefix}/images/${file}`, width, height, alt };
}

export const images = {
  kirtan: image({
    file: "temple-kirtan.webp",
    width: 2200,
    height: 1467,
    alt: "Devotees seated on the temple floor during kirtan, with the altar to the right"
  }),
  altarWorship: image({
    file: "altar-worship.webp",
    width: 1600,
    height: 1067,
    alt: "A priest offering worship at the deity altar"
  }),
  altarDeities: image({
    file: "altar-deities.webp",
    width: 1600,
    height: 1067,
    alt: "The temple altar seen through carved marble arches"
  }),
  prabhupada: image({
    file: "prabhupada-shrine.webp",
    width: 867,
    height: 1300,
    alt: "The murti of Srila Prabhupada seated in a carved marble shrine"
  }),
  harmonium: image({
    file: "harmonium.webp",
    width: 867,
    height: 1300,
    alt: "A devotee playing harmonium and singing at a microphone"
  }),
  gathering: image({
    file: "temple-gathering.webp",
    width: 1600,
    height: 1067,
    alt: "The community gathered on the temple floor for class"
  }),
  giftShop: image({
    file: "gift-shop.webp",
    width: 1500,
    height: 1000,
    alt: "The temple gift shop entrance surrounded by tropical planting"
  }),
  garden: image({
    file: "garden-courtyard.webp",
    width: 1500,
    height: 1000,
    alt: "The garden courtyard with shaded tables where prasadam is taken"
  }),
  seated: image({
    file: "devotees-seated.webp",
    width: 1500,
    height: 1000,
    alt: "Devotees seated together listening during a temple programme"
  }),
  rathaYatra: image({
    file: "ratha-yatra.webp",
    width: 547,
    height: 365,
    alt: "Devotees pulling the Jagannatha chariot through the street at Miami Ratha Yatra"
  }),
  omPots: image({
    file: "om-pots.webp",
    width: 1200,
    height: 800,
    alt: "Hand-painted clay pots decorated with the om symbol"
  })
} as const;

export type TempleImage = (typeof images)[keyof typeof images];
