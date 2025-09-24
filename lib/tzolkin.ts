// Mayan Tzolkin Calendar and Dreamspell System
// Based on the 260-day cycle with 20 solar seals and 13 galactic tones

export interface SolarSeal {
  number: number;
  name: string;
  color: string;
  element: string;
  power: string;
  action: string;
  essence: string;
}

export interface GalacticTone {
  number: number;
  name: string;
  function: string;
  power: string;
  action: string;
}

export interface TzolkinDay {
  dayNumber: number;
  galacticTone: GalacticTone;
  solarSeal: SolarSeal;
  signature: string;
  guide: SolarSeal;
  ally: SolarSeal;
  challenge: SolarSeal;
  occult: SolarSeal;
}

// The 20 Solar Seals
export const SOLAR_SEALS: SolarSeal[] = [
  { number: 1, name: "Red Dragon", color: "Red", element: "Fire", power: "Birth", action: "Nurtures", essence: "Being" },
  { number: 2, name: "White Wind", color: "White", element: "Air", power: "Spirit", action: "Communicates", essence: "Breath" },
  { number: 3, name: "Blue Night", color: "Blue", element: "Water", power: "Dreams", action: "Dreams", essence: "Intuition" },
  { number: 4, name: "Yellow Seed", color: "Yellow", element: "Earth", power: "Flowering", action: "Targets", essence: "Awareness" },
  { number: 5, name: "Red Serpent", color: "Red", element: "Fire", power: "Life Force", action: "Survives", essence: "Instinct" },
  { number: 6, name: "White World-Bridger", color: "White", element: "Air", power: "Death", action: "Equalizes", essence: "Opportunity" },
  { number: 7, name: "Blue Hand", color: "Blue", element: "Water", power: "Accomplishment", action: "Knows", essence: "Healing" },
  { number: 8, name: "Yellow Star", color: "Yellow", element: "Earth", power: "Elegance", action: "Beautifies", essence: "Art" },
  { number: 9, name: "Red Moon", color: "Red", element: "Fire", power: "Universal Water", action: "Purifies", essence: "Flow" },
  { number: 10, name: "White Dog", color: "White", element: "Air", power: "Heart", action: "Loves", essence: "Loyalty" },
  { number: 11, name: "Blue Monkey", color: "Blue", element: "Water", power: "Magic", action: "Plays", essence: "Illusion" },
  { number: 12, name: "Yellow Human", color: "Yellow", element: "Earth", power: "Free Will", action: "Influences", essence: "Wisdom" },
  { number: 13, name: "Red Skywalker", color: "Red", element: "Fire", power: "Space", action: "Explores", essence: "Wakefulness" },
  { number: 14, name: "White Wizard", color: "White", element: "Air", power: "Timelessness", action: "Enchants", essence: "Receptivity" },
  { number: 15, name: "Blue Eagle", color: "Blue", element: "Water", power: "Vision", action: "Creates", essence: "Mind" },
  { number: 16, name: "Yellow Warrior", color: "Yellow", element: "Earth", power: "Intelligence", action: "Questions", essence: "Fearlessness" },
  { number: 17, name: "Red Earth", color: "Red", element: "Fire", power: "Evolution", action: "Evolves", essence: "Navigation" },
  { number: 18, name: "White Mirror", color: "White", element: "Air", power: "Endlessness", action: "Reflects", essence: "Order" },
  { number: 19, name: "Blue Storm", color: "Blue", element: "Water", power: "Self-Generation", action: "Catalyzes", essence: "Energy" },
  { number: 20, name: "Yellow Sun", color: "Yellow", element: "Earth", power: "Universal Fire", action: "Enlightens", essence: "Life" }
];

// The 13 Galactic Tones
export const GALACTIC_TONES: GalacticTone[] = [
  { number: 1, name: "Magnetic", function: "Attract", power: "Purpose", action: "Unify" },
  { number: 2, name: "Lunar", function: "Polarize", power: "Challenge", action: "Stabilize" },
  { number: 3, name: "Electric", function: "Activate", power: "Service", action: "Bond" },
  { number: 4, name: "Self-Existing", function: "Define", power: "Form", action: "Measure" },
  { number: 5, name: "Overtone", function: "Empower", power: "Radiance", action: "Command" },
  { number: 6, name: "Rhythmic", function: "Organize", power: "Equality", action: "Balance" },
  { number: 7, name: "Resonant", function: "Channel", power: "Attunement", action: "Inspire" },
  { number: 8, name: "Galactic", function: "Harmonize", power: "Integrity", action: "Model" },
  { number: 9, name: "Solar", function: "Pulse", power: "Intention", action: "Realize" },
  { number: 10, name: "Planetary", function: "Perfect", power: "Manifestation", action: "Produce" },
  { number: 11, name: "Spectral", function: "Dissolve", power: "Liberation", action: "Release" },
  { number: 12, name: "Crystal", function: "Dedicate", power: "Cooperation", action: "Universalize" },
  { number: 13, name: "Cosmic", function: "Endure", power: "Presence", action: "Transcend" }
];

// Calculate the Dreamspell Tzolk'in day number from a given date
// Using July 26, 1987 as reference date with leap day adjustment
// The Galactic Calendar skips February 29th (leap day) to maintain balance
export function calculateTzolkinDay(date: Date): number {
  const referenceDate = new Date(1987, 6, 26); // July 26, 1987
  
  // Calculate the number of leap days to skip between reference and target date
  const leapDaysToSkip = countLeapDays(referenceDate, date);
  
  // Calculate days since July 26, 1987, then subtract leap days
  const timeDiff = date.getTime() - referenceDate.getTime();
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  const adjustedDays = daysDiff - leapDaysToSkip;
  
  // Apply offset to match Dreamspell system
  const offset = 33;
  const tzolkinDay = ((adjustedDays + offset) % 260 + 260) % 260;
  return tzolkinDay;
}

// Count leap days between two dates (February 29th occurrences)
function countLeapDays(startDate: Date, endDate: Date): number {
  let leapDays = 0;
  const startYear = startDate.getFullYear();
  const endYear = endDate.getFullYear();
  
  for (let year = startYear; year <= endYear; year++) {
    if (isLeapYear(year)) {
      const leapDay = new Date(year, 1, 29); // February 29th
      
      // Only count if the leap day is between our date range
      if (leapDay >= startDate && leapDay <= endDate) {
        leapDays++;
      }
    }
  }
  
  return leapDays;
}

// Check if a year is a leap year
function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// Get the solar seal for a given day number (1-260)
export function getSolarSeal(dayNumber: number): SolarSeal {
  const sealIndex = (dayNumber - 1) % 20;
  return SOLAR_SEALS[sealIndex];
}

// Get the galactic tone for a given day number (1-260)
export function getGalacticTone(dayNumber: number): GalacticTone {
  const toneIndex = (dayNumber - 1) % 13;
  return GALACTIC_TONES[toneIndex];
}

// Calculate the guide, ally, challenge, and occult seals
export function calculateSupportingSeals(solarSeal: SolarSeal, galacticToneNumber: number): {
  guide: SolarSeal;
  ally: SolarSeal;
  challenge: SolarSeal;
  occult: SolarSeal;
} {
  const sealNumber = solarSeal.number;
  
  // Challenge: always 10 positions away (furthest glyph)
  const challengeIndex = (sealNumber - 1 + 10) % 20;
  const challenge = SOLAR_SEALS[challengeIndex];
  
  // Ally: when added to yours equals 19
  const allyNumber = 19 - sealNumber;
  const allyIndex = (allyNumber - 1 + 20) % 20; // Ensure positive index
  const ally = SOLAR_SEALS[allyIndex];
  
  // Occult: same distance to top or bottom, looking for the opposite
  // Calculate distance from current position to end (20)
  const distanceToEnd = 20 - sealNumber;
  // The occult is at the same distance from the beginning
  const occultNumber = distanceToEnd + 1;
  const occult = SOLAR_SEALS[occultNumber - 1];
  
  // Guide: based on the galactic tone number (day in wavespell)
  // The guide is determined by which day of the 13-day wavespell you were born on
  let guideNumber: number;
  if (galacticToneNumber === 1 || galacticToneNumber === 6 || galacticToneNumber === 11) {
    // 1, 6, 11 is guided by itself
    guideNumber = sealNumber;
  } else if (galacticToneNumber === 2 || galacticToneNumber === 7 || galacticToneNumber === 12) {
    // 2, 7, 12 add 12
    guideNumber = (sealNumber + 12 - 1) % 20 + 1;
  } else if (galacticToneNumber === 3 || galacticToneNumber === 8 || galacticToneNumber === 13) {
    // 3, 8, 13 add 4
    guideNumber = (sealNumber + 4 - 1) % 20 + 1;
  } else if (galacticToneNumber === 4 || galacticToneNumber === 9) {
    // 4, 9 add 16 (or subtract 4)
    guideNumber = (sealNumber + 16 - 1) % 20 + 1;
  } else if (galacticToneNumber === 5 || galacticToneNumber === 10) {
    // 5, 10 add 8
    guideNumber = (sealNumber + 8 - 1) % 20 + 1;
  } else {
    // Fallback - shouldn't happen with 13 tones
    guideNumber = sealNumber;
  }
  const guide = SOLAR_SEALS[guideNumber - 1];
  
  return { guide, ally, challenge, occult };
}

// Get complete Tzolkin day information for a given date
export function getTzolkinDay(date: Date): TzolkinDay {
  const dayNumber = calculateTzolkinDay(date) + 1; // Convert to 1-based
  const galacticTone = getGalacticTone(dayNumber);
  const solarSeal = getSolarSeal(dayNumber);
  const { guide, ally, challenge, occult } = calculateSupportingSeals(solarSeal, galacticTone.number);
  
  // Extract the name part from the solar seal (e.g., "Seed" from "Yellow Seed")
  const sealName = solarSeal.name.split(' ').slice(1).join(' ');
  const signature = `${solarSeal.color} ${galacticTone.name} ${sealName}`;
  
  return {
    dayNumber,
    galacticTone,
    solarSeal,
    signature,
    guide,
    ally,
    challenge,
    occult
  };
}

// Get today's Tzolkin day
export function getTodayTzolkinDay(): TzolkinDay {
  return getTzolkinDay(new Date());
}
