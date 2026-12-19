export const wedding = {
  bride: {
    first: "Morenikeji",
    second: "Aisha",
    full: "Morenikeji Aisha",
  },
  groom: {
    first: "Adeyinka",
    second: "Abdulafeez",
    full: "Adeyinka Abdulafeez",
  },
  monogram: { left: "M", right: "A" },
  hashtag: "#Fisha",
  celebration: "Nikah",
  date: {
    /** 10:00 in Africa/Lagos, which is UTC+1 with no daylight saving. */
    iso: "2027-04-24T10:00:00+01:00",
    timeZone: "Africa/Lagos",
    weekday: "Saturday",
    day: "24",
    dayArabic: "٢٤",
    month: "April",
    year: "2027",
    display: "Saturday, 24 April 2027",
    time: "10:00 AM",
    timeSpoken: "Ten o’clock in the morning",
  },
  venue: {
    name: "International Conference Centre",
    city: "Lagos",
    country: "Nigeria",
    full: "International Conference Centre, Lagos, Nigeria",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=International%20Conference%20Centre%2C%20Lagos%2C%20Nigeria",
  },
  /**
   * Used only to close the calendar hold. It is not published on the page
   * as an end time, because none was given.
   */
  calendarEndIso: "2027-04-24T13:00:00+01:00",
  bismillah: {
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    english: "In the name of Allah, the Most Gracious, the Most Merciful.",
  },
  verse: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    english:
      "And among His signs is that He created for you spouses from among yourselves so that you may find tranquillity in them; and He placed between you affection and mercy. Surely in this are signs for people who reflect.",
    surah: "Surah Ar-Rum",
    ayah: "21",
  },
  invitationLine: "A celebration of love",
  together: "Together with our families",
  story: {
    eyebrow: "Our story",
    title: "Two hearts, one quiet prayer answered.",
    intro:
      "With gratitude to Almighty Allah and the blessing of both families, Morenikeji and Adeyinka invite you to witness the beginning of their home together.",
    chapters: [
      {
        image: "groom",
        index: "01",
        kicker: "The groom",
        title: "Adeyinka Abdulafeez",
        body: "Grounded in faith, steady in character, and generous in warmth—Adeyinka brings calm, devotion, and quiet strength to every room he enters.",
      },
      {
        image: "bride",
        index: "02",
        kicker: "The bride",
        title: "Morenikeji Aisha",
        body: "Graceful in spirit, thoughtful in word, and radiant in kindness—Morenikeji carries a gentle joy that turns every gathering into home.",
      },
      {
        image: "couple",
        index: "03",
        kicker: "Together",
        title: "Morenikeji & Adeyinka",
        body: "What began in mutual respect grew into companionship, shared purpose, and a promise made before family and Allah to walk forward side by side.",
      },
    ],
  },
  schedule: [
    {
      time: "09:30 AM",
      title: "Arrival of Families & Guests",
      detail: "Welcome reception and seating inside the main conference hall.",
    },
    {
      time: "10:00 AM",
      title: "The Nikah Ceremony",
      detail: "Qur’an recitation, marriage khutbah, and solemnization of the union.",
    },
    {
      time: "11:30 AM",
      title: "Du’a & Family Portraits",
      detail: "Prayers for the couple followed by portraits with both families.",
    },
    {
      time: "12:30 PM",
      title: "Walimah Reception",
      detail: "Celebratory luncheon, warm fellowship, and music.",
    },
  ],
  notes: [
    {
      label: "Attire & Colours",
      title: "Modest & Formal",
      detail: "Ivory, emerald green, and champagne gold.",
    },
    {
      label: "Arrival",
      title: "Doors open at 9:30 AM",
      detail: "The Nikah begins promptly at 10:00 AM. On-site parking is available at the venue.",
    },
    {
      label: "Wishes & Prayers",
      title: "Your presence is our gift",
      detail: "Above all else, we ask for your sincere du’a for a home filled with peace and barakah.",
    },
  ],
  rsvp: {
    maxGuests: 5,
    messageLimit: 500,
  },
  closing: {
    line: "May the home they make be filled with affection and mercy.",
    blessing: "With the blessing of their families",
  },
  navigation: [
    { href: "#home", label: "Home" },
    { href: "#story", label: "Our Story" },
    { href: "#celebration", label: "The Celebration" },
    { href: "#venue", label: "Venue" },
    { href: "#rsvp", label: "RSVP" },
  ],
} as const;

export type NavTheme = "light" | "dark";

export const NIKAH_AT = Date.parse(wedding.date.iso);

export type StoryImageId = (typeof wedding.story.chapters)[number]["image"];
