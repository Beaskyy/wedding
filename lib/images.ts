/**
 * Every photograph on the site is declared here.
 * To use a real picture later, set `src` to a file in /public
 * (for example "/photos/hero.jpg") and leave the layout untouched.
 * Keep `src` null until the couple’s own photographs are ready.
 * Do not point these slots at stock or generated people.
 */
export const imageSlots = {
  hero: {
    src: null,
    label: "Couple portrait",
    mark: "M · A",
    alt: "Portrait of Morenikeji Aisha and Adeyinka Abdulafeez, still to be added",
  },
  groom: {
    src: null,
    label: "Groom portrait",
    mark: "A",
    alt: "Portrait of Adeyinka Abdulafeez, still to be added",
  },
  bride: {
    src: null,
    label: "Bride portrait",
    mark: "M",
    alt: "Portrait of Morenikeji Aisha, still to be added",
  },
  couple: {
    src: null,
    label: "Couple photograph",
    mark: "M · A",
    alt: "Photograph of Morenikeji and Adeyinka together, still to be added",
  },
  venue: {
    src: null,
    label: "Venue photograph",
    mark: "ICC",
    alt: "Photograph of the International Conference Centre, Lagos, still to be added",
  },
  gallery: {
    src: null,
    label: "Wedding gallery",
    mark: "",
    alt: "Wedding gallery photograph, still to be added",
  },
} as const;

export type ImageSlotId = keyof typeof imageSlots;

export type ImageSlot = {
  src: string | null;
  label: string;
  mark: string;
  alt: string;
};

export function getImageSlot(id: ImageSlotId): ImageSlot {
  return imageSlots[id];
}
