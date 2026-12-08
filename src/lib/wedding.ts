export const wedding = {
  date: "2027-01-26T12:00:00+05:30",
  maps: "https://maps.app.goo.gl/GiWDv3M43xqAPQz18",
  aneriMaps: "https://maps.app.goo.gl/QVDrxre8UZSbwT5U6",
  parents: {
    groom: "Son of Smt. Sonu Gor & Shri Tushar Jayantilal Gor",
    bride: "Daughter of Smt. Kiran Supeda & Shri Praful Keshavlal Supeda",
  },
  // Existing portraits are preserved; replace these files to update photographs.
  portraits: {
    groom: "/images/groom.jpeg" as string | null,
    bride: "/images/bride.jpeg" as string | null,
  }, // '/images/groom.jpg', '/images/bride.jpg'
};
export const venues = [
  {
    id: "mandir",
    name: "BAPS Swaminarayan Mandir, Nadiad",
    address: "Yogi Farm, Piplag Road, Nadiad, Gujarat 387001",
    tag: "Shubh Vivah (Wedding Ceremony)",
    date: "26th January 2027, 12:00 PM",
    maps: wedding.maps,
    note: "Please arrive a little early. Kindly dress modestly, remove footwear where indicated, and observe the Mandir’s guidance on photography.",
  },
  {
    id: "aneri",
    name: "Aneri Heights, Dumral, Nadiad",
    address: "Dumral, Nadiad, Gujarat",
    tag: "Mandva Murat, Haldi & Sangeet Ceremonies",
    date: "25th January 2027",
    maps: wedding.aneriMaps,
    note: "Join us for morning blessings, an afternoon of haldi, and a joyful evening of music and celebration.",
  },
];
const aneri = { venue: venues[1].name, maps: wedding.aneriMaps };
export const events = [
  {
    id: "mandva",
    name: "Mandva Murat",
    date: "Monday, 25th January 2027",
    time: "Morning",
    ...aneri,
    caption: "Sacred morning blessings & traditional Gujarati mandap rituals.",
    theme: "Ivory, Pastel Mint & Antique Gold",
    attire: "Traditional attire",
    colors: [
      { name: "Ivory", hex: "#FAF6F0" },
      { name: "Pastel Mint", hex: "#C7D3C5" },
      { name: "Antique Gold", hex: "#C8A86B" },
    ],
  },
  {
    id: "haldi",
    name: "Haldi Ceremony",
    date: "Monday, 25th January 2027",
    time: "Afternoon",
    ...aneri,
    caption: "Sunlit floral showers & joyful turmeric traditions.",
    theme: "Soft Marigold, Butter Yellow & Cream",
    attire: "Florals",
    colors: [
      { name: "Soft Marigold", hex: "#F3C86A" },
      { name: "Butter Yellow", hex: "#FCE9B8" },
      { name: "Cream", hex: "#FAF6F0" },
    ],
  },
  {
    id: "sangeet",
    name: "Sangeet Ceremony",
    date: "Monday, 25th January 2027",
    time: "Night",
    ...aneri,
    caption: "An enchanting evening of music, dance & royal celebration.",
    theme:
      "Regal Evening Shades — Deep Maroon, Midnight Black, Charcoal & Antique Gold Shimmer",
    attire: "Regal evening shimmer",
    colors: [
      { name: "Deep Maroon", hex: "#5A1826" },
      { name: "Midnight Black", hex: "#18181B" },
      { name: "Charcoal Slate", hex: "#322E33" },
      { name: "Champagne Gold", hex: "#C8A86B" },
    ],
  },
  {
    id: "vivah",
    name: "Shubh Vivah",
    date: "Tuesday, 26th January 2027",
    time: "12:00 PM IST",
    venue: venues[0].name,
    maps: wedding.maps,
    caption:
      "The wedding ceremony, in the presence of our loved ones and divine blessings.",
    theme: "Royal Ivory, Blush Rose, Brushed Silver & Gold",
    attire: "Heritage wear",
    colors: [
      { name: "Royal Ivory", hex: "#FAF6F0" },
      { name: "Blush Rose", hex: "#E8CFC8" },
      { name: "Brushed Silver", hex: "#D7D4CE" },
      { name: "Gold", hex: "#C8A86B" },
    ],
  },
];
export function countdown(now: number) {
  const seconds = Math.max(
    0,
    Math.floor((new Date(wedding.date).getTime() - now) / 1000),
  );
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
}
