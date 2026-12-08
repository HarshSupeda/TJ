export const wedding = {
  date: '2027-01-26T12:00:00+05:30',
  maps: 'https://www.google.com/maps/search/?api=1&query=BAPS+Swaminarayan+Mandir+Nadiad',
  // To add portraits, put the images in public/images and change null to the indicated path.
  portraits: { groom: null as string | null, bride: null as string | null }, // '/images/groom.jpg', '/images/bride.jpg'
};
export const events = [
  { id: 'mandva', name: 'Mandva Murat', date: 'Monday, 25 January 2027', time: 'Morning', caption: 'Sacred morning blessings & traditional Gujarati mandap rituals.', theme: 'Ivory, Pastel Mint & Antique Gold', attire: 'Traditional attire', colors: ['#FAF6F0', '#C7D3C5', '#C8A86B'] },
  { id: 'haldi', name: 'Haldi Ceremony', date: 'Monday, 25 January 2027', time: 'Afternoon', caption: 'Sunlit floral showers & joyful turmeric traditions.', theme: 'Soft Marigold, Butter Yellow & Cream', attire: 'Florals', colors: ['#F3C86A', '#FCE9B8', '#FAF6F0'] },
  { id: 'sangeet', name: 'Sangeet Ceremony', date: 'Monday, 25 January 2027', time: 'Night', caption: 'An enchanting evening of music, dance & royal celebration.', theme: 'Champagne Gold, Brushed Silver & Pearl', attire: 'Shimmering Indo-Western', colors: ['#D8BE8B', '#D7D4CE', '#F4EEE6'] },
  { id: 'vivah', name: 'Shubh Vivah', date: 'Tuesday, 26 January 2027', time: '12:00 PM IST', caption: 'The wedding ceremony, in the presence of our loved ones and divine blessings.', theme: 'Royal Ivory, Blush Rose, Silver & Gold', attire: 'Heritage wear', colors: ['#FAF6F0', '#E8CFC8', '#D7D4CE', '#C8A86B'] },
];
export function countdown(now: number) {
  const seconds = Math.max(0, Math.floor((new Date(wedding.date).getTime() - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}
