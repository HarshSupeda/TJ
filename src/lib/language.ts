import { useSyncExternalStore } from "react";

const gujarati = {
  "26": "૨૬",
  "2027": "૨૦૨૭",
  "Jemini & Tejendra": "જેમિની સંગ તેજેન્દ્ર",
  "Jemini Supeda": "જેમિની સુપેડા",
  "Tejendra Gor": "તેજેન્દ્ર ગોર",
  "Daughter of Smt. Kiran Supeda & Shri Praful Keshavlal Supeda":
    "શ્રીમતી કિરણ સુપેડા અને શ્રી પ્રફુલ કેશવલાલ સુપેડાની સુપુત્રી",
  "Son of Smt. Sonu Gor & Shri Tushar Jayantilal Gor":
    "શ્રીમતી સોનુ ગોર અને શ્રી તુષાર જયંતીલાલ ગોરના સુપુત્ર",
  "WITH LOVE & BLESSINGS": "સ્નેહ અને આશીર્વાદ સાથે",
  "A BEAUTIFUL BEGINNING": "એક મંગળ શરૂઆત",
  "A CELEBRATION OF LOVE & TOGETHERNESS": "પ્રેમ અને સહજીવનનો ઉત્સવ",
  "Requests the pleasure": "આપની સ્નેહભરી",
  "of your company": "ઉપસ્થિતિની અભિલાષા",
  "Tap seal or scroll to open":
    "કંકોત્રી ખોલવા મુદ્રાને સ્પર્શો અથવા સ્ક્રોલ કરો",
  "Tap seal to open the wedding invitation":
    "લગ્ન કંકોત્રી ખોલવા મુદ્રાને સ્પર્શો",
  "Skip introduction": "સીધી કંકોત્રી જુઓ",
  "26 · 01 · 2027": "૨૬ · ૦૧ · ૨૦૨૭",
  "Open Jemini and Tejendra’s wedding invitation":
    "જેમિની અને તેજેન્દ્રની લગ્ન કંકોત્રી ખોલો",
  "Skip to invitation": "સીધા કંકોત્રી પર જાઓ",
  "Wedding invitation": "લગ્ન કંકોત્રી",
  "Jemini and Tejendra home": "જેમિની અને તેજેન્દ્રની કંકોત્રીનું મુખપૃષ્ઠ",
  Invitation: "કંકોત્રી",
  "The Couple": "વધૂ-વર",
  Celebrations: "પ્રસંગો",
  "The Venue": "સ્થળ",
  "|| Shree Ganeshaya Namah ||": "|| શ્રી ગણેશાય નમઃ ||",
  "|| Jay Shree Ganesh ||": "|| જય શ્રી ગણેશ ||",
  "|| Shree Swaminarayanaya Namah ||": "|| શ્રી સ્વામિનારાયણાય નમઃ ||",
  "|| Jay Swaminarayan ||": "|| જય સ્વામિનારાયણ ||",
  "26 January 2027": "૨૬ જાન્યુઆરી ૨૦૨૭",
  "THE WEDDING CELEBRATION OF": "મંગળ પરિણય",
  "Together with their families, request the pleasure of your company to celebrate their wedding on":
    "અમારા લગ્નોત્સવમાં સહપરિવાર પધારી અમને આશીર્વાદ આપવા આપને હાર્દિક આમંત્રણ છે.",
  JANUARY: "જાન્યુઆરી",
  TUESDAY: "મંગળવાર",
  "Savant 2083, Posh Vad 5": "સંવત ૨૦૮૩, પોષ વદ ૫",
  "Savant 2083, Posh Vad 3": "સંવત ૨૦૮૩, પોષ વદ ૩",
  "To be held at": "લગ્નસ્થળ",
  "BAPS Swaminarayan Mandir, Nadiad": "બી.એ.પી.એસ. સ્વામિનારાયણ મંદિર, નડિયાદ",
  "Aneri Heights, Dumral, Nadiad": "અનેરી હાઇટ્સ, ડુમરાલ, નડિયાદ",
  "Wedding Jaan Start · 9:00 AM IST": "જાન પ્રસ્થાન · સવારે ૯:૦૦ વાગ્યે",
  "Wedding (Hast Melap) · 11:00 AM IST": "હસ્તમેળાપ · સવારે ૧૧:૦૦ વાગ્યે",
  "THE BEGINNING OF FOREVER": "સહજીવનનો આરંભ",
  Countdown: "મંગળ ઘડીની પ્રતીક્ષા",
  "UNTIL 26 JANUARY 2027": "૨૬ જાન્યુઆરી ૨૦૨૭ સુધી",
  "Every moment brings us closer to forever.":
    "દરેક ક્ષણ સાથે મંગળ ઘડી નજીક આવે છે.",
  Days: "દિવસ",
  Hours: "કલાક",
  Minutes: "મિનિટ",
  Seconds: "સેકંડ",
  "TWO HEARTS · ONE SACRED JOURNEY": "બે હૈયાં · એક પવિત્ર બંધન",
  "Meant to be": "જન્મોજન્મના સાથી",
  "With gratitude for yesterday and dreams for tomorrow.":
    "વીતેલી પળોનો આભાર અને આવતી કાલનાં સ્વપ્નો.",
  "THE BRIDE": "નવવધૂ",
  "THE GROOM": "વરરાજા",
  "A beautiful beginning, a lifetime of togetherness.":
    "એક સુંદર શરૂઆત, જીવનભરનો સાથ.",
  "A new chapter, with love at its heart.":
    "સ્નેહથી છલકાતું જીવનનું નવું પ્રકરણ.",
  "TOGETHER, ALWAYS.": "સદાય સાથે",
  "A PORTRAIT TO COME": "છબી ટૂંક સમયમાં",
  "MOMENTS TO CHERISH": "યાદગાર પળો",
  "The Celebrations": "મંગળ પ્રસંગો",
  "Two days of tradition, joy, and the people we love.":
    "સ્વજનોના સંગાથે પરંપરા અને આનંદના બે દિવસ.",
  "THE AUSPICIOUS DAY": "શુભ તિથિ",
  "THE VENUE": "પ્રસંગ સ્થળ",
  "View on Google Maps": "ગૂગલ નકશામાં જુઓ",
  "WHERE OUR FOREVER BEGINS": "અમારા સહજીવનનો આરંભ",
  "The Sacred Venues": "મંગળ સ્થળો",
  "Two beautiful settings. One unforgettable celebration.":
    "બે સુંદર સ્થળે એક યાદગાર લગ્નોત્સવ.",
  "NADIAD · GUJARAT": "નડિયાદ · ગુજરાત",
  "IN THE PRESENCE OF DIVINE BLESSINGS": "પ્રભુના આશીર્વાદની છત્રછાયામાં",
  "SURROUNDED BY LOVE & TOGETHERNESS": "સ્વજનોના સ્નેહભર્યા સંગાથે",
  "Get Directions": "માર્ગદર્શન મેળવો",
  "Google Maps": "ગૂગલ નકશા",
  "Blessings for Jemini & Tejendra": "જેમિની અને તેજેન્દ્રને આશીર્વાદ",
  "With love and blessings from the Supeda & Gor families":
    "સુપેડા અને ગોર પરિવારના સ્નેહ અને આશીર્વાદ સાથે",
  "Open the invitation again": "કંકોત્રી ફરી ખોલો",
  "Background music controls": "પાર્શ્વસંગીતનું નિયંત્રણ",
  "Music unavailable": "સંગીત ઉપલબ્ધ નથી",
  "Pause Lover": "લવર રોકો",
  "Play Lover": "લવર વગાડો",
  "Swipe up to explore": "આગળ જોવા સ્ક્રોલ કરો",
  "Sacred Rituals": "પવિત્ર વિધિઓ",
  "Monday, 25th January 2027": "સોમવાર, ૨૫ જાન્યુઆરી ૨૦૨૭",
  "Tuesday, 26th January 2027": "મંગળવાર, ૨૬ જાન્યુઆરી ૨૦૨૭",
  "9:00 AM": "સવારે ૯:૦૦",
  "9:45 AM": "સવારે ૯:૪૫",
  "10:30 AM": "સવારે ૧૦:૩૦",
  "11:00 AM": "સવારે ૧૧:૦૦",
  "3:00 PM": "બપોરે ૩:૦૦",
  "7:00 PM": "સાંજે ૭:૦૦",
  "Ganesh Sthapna": "ગણેશ સ્થાપના",
  "Mandap Murat": "મંડપ મુહૂર્ત",
  "Grah Shanti": "ગ્રહ શાંતિ",
  Mameru: "મામેરું",
  "Haldi Ceremony": "હલ્દી વિધિ",
  "Sangeet Ceremony": "સંગીત સંધ્યા",
  "Shubh Vivah": "શુભ વિવાહ",
  "Wedding Jaan Start": "જાન પ્રસ્થાન",
  "Wedding (Hast Melap)": "હસ્તમેળાપ",
  "Sacred morning blessings & traditional Gujarati mandap rituals.":
    "ગણેશજીની સ્થાપના અને મંડપ મુહૂર્તના મંગળ સંસ્કાર.",
  "Sunlit floral showers & joyful turmeric traditions.":
    "સ્વજનોના હાથે હલ્દી અને ફૂલોની વર્ષા.",
  "An enchanting evening of music, dance & royal celebration.":
    "સૂર, તાલ અને નૃત્યથી સજેલી સંગીત સંધ્યા.",
  "The wedding ceremony, in the presence of our loved ones and divine blessings.":
    "પ્રભુના આશીર્વાદ અને સ્વજનોની સાક્ષીએ પવિત્ર લગ્નવિધિ.",
  "Yogi Farm, Piplag Road, Nadiad, Gujarat 387001":
    "યોગી ફાર્મ, પીપળગ રોડ, નડિયાદ, ગુજરાત ૩૮૭૦૦૧",
  "Dumral, Nadiad, Gujarat": "ડુમરાલ, નડિયાદ, ગુજરાત",
  "Shubh Vivah (Wedding Ceremony)": "શુભ વિવાહ અને હસ્તમેળાપ",
  "Sacred Rituals, Haldi & Sangeet Ceremonies":
    "પવિત્ર વિધિઓ, હલ્દી વિધિ અને સંગીત સંધ્યા",
  "26th January 2027 · Jaan Start: 9:00 AM · Hast Melap: 11:00 AM":
    "૨૬ જાન્યુઆરી ૨૦૨૭ · જાન પ્રસ્થાન સવારે ૯:૦૦ · હસ્તમેળાપ સવારે ૧૧:૦૦",
  "25th January 2027": "૨૫ જાન્યુઆરી ૨૦૨૭",
  "Please arrive a little early. Kindly dress modestly, remove footwear where indicated, and observe the Mandir’s guidance on photography.":
    "કૃપા કરીને થોડા વહેલા પધારશો. મંદિરમાં શાલીન વસ્ત્રો પહેરશો, સૂચિત સ્થળે પગરખાં ઉતારશો અને ફોટોગ્રાફી અંગેની સૂચનાઓનું પાલન કરશો.",
  "Join us for morning blessings, an afternoon of haldi, and a joyful evening of music and celebration.":
    "સવારના મંગળ પ્રસંગો, બપોરની હલ્દી અને સાંજની સંગીત સંધ્યામાં સહપરિવાર પધારશો.",
} as const;
export type Phrase = keyof typeof gujarati;
export type Language = "en" | "gu";
const key = "wedding-language";
let sessionLanguage: Language | undefined;
function snapshot(): Language {
  try {
    return (
      sessionLanguage ?? (localStorage.getItem(key) === "gu" ? "gu" : "en")
    );
  } catch {
    return sessionLanguage ?? "en";
  }
}
function subscribe(notify: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === key) {
      sessionLanguage = undefined;
      notify();
    }
  };
  window.addEventListener(key, notify);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(key, notify);
    window.removeEventListener("storage", onStorage);
  };
}
export function chooseLanguage(language: Language) {
  sessionLanguage = language;
  try {
    localStorage.setItem(key, language);
  } catch {
    /* The in-memory preference still applies. */
  }
  window.dispatchEvent(new Event(key));
}
const serverLanguage = (): Language => "en";
const english = (phrase: Phrase) => phrase;
const gu = (phrase: Phrase) => gujarati[phrase];
export function useLanguage() {
  const language = useSyncExternalStore(subscribe, snapshot, serverLanguage);
  return { language, t: language === "gu" ? gu : english };
}
