/**
 * Every photograph on the site is declared here.
 * To use a real picture later, set `src` to a file in /public
 * (for example "/photos/hero.jpg") and leave the layout untouched.
 * Keep `src` null until the couple’s own photographs are ready.
 * Do not point these slots at stock or generated people.
 */
export const imageSlots = {
  hero: {
    src: "/photos/hero.jpg",
    label: "M · A monogram backdrop",
    mark: "M · A",
    alt: "Deep emerald plaster wedding backdrop embossed with a gold M · A monogram in warm sunlight",
    objectPosition: "object-center",
  },
  groom: {
    src: "/photos/image2.png",
    label: "Groom portrait",
    mark: "A",
    alt: "Portrait of Adeyinka Abdulafeez",
    objectPosition: "object-[50%_20%]",
  },
  bride: {
    src: "/photos/bride.jpg",
    label: "Bride portrait",
    mark: "M",
    alt: "Portrait of Morenikeji Aisha",
    objectPosition: "object-[50%_20%]",
  },
  couple: {
    src: null,
    label: "Couple photograph",
    mark: "M · A",
    alt: "Photograph of Morenikeji and Adeyinka together",
    objectPosition: "object-[50%_25%]",
  },
  venue: {
    src: null,
    label: "Venue photograph",
    mark: "ICC",
    alt: "Photograph of the International Conference Centre, Lagos",
    objectPosition: "object-center",
  },
  gallery: {
    src: null,
    label: "Wedding gallery",
    mark: "",
    alt: "Wedding gallery of Morenikeji and Adeyinka",
    objectPosition: "object-center",
  },
} as const;

export type ImageSlotId = keyof typeof imageSlots;

export type ImageSlot = {
  src: string | null;
  label: string;
  mark: string;
  alt: string;
  objectPosition: string;
};

export function getImageSlot(id: ImageSlotId): ImageSlot {
  return imageSlots[id];
}
