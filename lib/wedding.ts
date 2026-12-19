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
    iso: "2027-04-26T10:00:00+01:00",
    timeZone: "Africa/Lagos",
    weekday: "Monday",
    day: "26",
    month: "April",
    year: "2027",
    display: "Monday, 26 April 2027",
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
  calendarEndIso: "2027-04-26T13:00:00+01:00",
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
    title: "What they will tell, when they are ready.",
    intro:
      "Two families, two names, and a record still to be written in their own words. Nothing here is invented. The portraits and the sentences are waiting for Morenikeji and Adeyinka.",
    chapters: [
      {
        image: "groom",
        index: "01",
        kicker: "The groom",
        title: "Adeyinka",
        body: "A portrait will be placed in this frame, with a few sentences in his own voice.",
      },
      {
        image: "bride",
        index: "02",
        kicker: "The bride",
        title: "Morenikeji",
        body: "A portrait will be placed in this frame, with a few sentences in her own voice.",
      },
      {
        image: "couple",
        index: "03",
        kicker: "Together",
        title: "The two",
        body: "A photograph of them together will complete this passage, beside the words they choose to share.",
      },
    ],
  },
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
