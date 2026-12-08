export const wedding = {
  date: "2027-01-26T11:00:00+05:30",
  maps: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJsQQoIelbXjkRDl2RguyqruA",
  aneriMaps: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ8dVy2ipbXjkR_m6LwVWAUrs",
  gujaratiDate: "Savant 2083, Posh Vad 5",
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
    date: "26th January 2027 · Baraat (વરઘોડો) : 9:00 AM · Wedding (હસ્તમેળાપ): 11:00 AM",
    maps: wedding.maps,
    note: "Please arrive a little early. Kindly dress modestly, remove footwear where indicated, and observe the Mandir’s guidance on photography.",
  },
  {
    id: "aneri",
    name: "Aneri Heights, Dumral, Nadiad",
    address: "Dumral, Nadiad, Gujarat",
    tag: "Sacred Rituals, Haldi & Sangeet Ceremonies",
    date: "25th January 2027",
    maps: wedding.aneriMaps,
    note: "Join us for morning blessings, an afternoon of haldi, and a joyful evening of music and celebration.",
  },
];
const aneri = { venue: venues[1].name, maps: wedding.aneriMaps };
export const events = [
  {
    id: "mandva",
    name: "Sacred Rituals",
    date: "Monday, 25th January 2027",
    gujaratiDate: "Savant 2083, Posh Vad 3",
    time: "9:00 AM",
    schedule: [{name:"Ganesh Sthapna",time:"9:00 AM"},{name:"Mandap Muhurat",time:"9:45 AM"},{name:"Grah Shanti",time:"10:30 AM"}],
    ...aneri,
    caption: "Sacred morning blessings & traditional Gujarati mandap rituals.",
  },
  {
    id: "haldi",
    name: "Haldi Ceremony",
    date: "Monday, 25th January 2027",
    gujaratiDate: "Savant 2083, Posh Vad 3",
    time: "3:00 PM",
    schedule: [],
    ...aneri,
    caption: "Sunlit floral showers & joyful turmeric traditions.",
  },
  {
    id: "sangeet",
    name: "Sangeet Ceremony",
    date: "Monday, 25th January 2027",
    gujaratiDate: "Savant 2083, Posh Vad 3",
    time: "7:00 PM",
    schedule: [],
    ...aneri,
    caption: "An enchanting evening of music, dance & royal celebration.",
  },
  {
    id: "vivah",
    name: "Shubh Vivah",
    date: "Tuesday, 26th January 2027",
    gujaratiDate: wedding.gujaratiDate,
    time: "11:00 AM · Hast Medap",
    schedule: [{name:"Baraat (વરઘોડો)",time:"9:00 AM"},{name:"Wedding (હસ્તમેળાપ)",time:"11:00 AM"}],
    venue: venues[0].name,
    maps: wedding.maps,
    caption:
      "The wedding ceremony, in the presence of our loved ones and divine blessings.",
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
