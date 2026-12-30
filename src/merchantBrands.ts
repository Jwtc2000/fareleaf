import { fold } from './receiptLocale'

/**
 * Chains a traveller in the US is likely to have a receipt from, as their name
 * is written. A chain's logo is often the one thing on a receipt the text
 * reader can't read, or reads with a letter wrong, while the name is printed
 * again in plain type further down.
 *
 * CLEAR names mean the chain wherever they are printed. The PLAIN ones are
 * also everyday words or street names, or are printed on other companies'
 * receipts, so they count only as a short line of their own in the header.
 */
const CLEAR = [
  // Eating
  "Arby's", 'Auntie Anne’s', 'Baskin-Robbins', 'Ben & Jerry’s', 'Bojangles', 'Buffalo Wild Wings', 'Burger King',
  "Carl's Jr", 'Caribou Coffee', "Carrabba's", 'Cheesecake Factory', 'Chick-fil-A', "Chili's", 'Chipotle',
  'Cracker Barrel', "Culver's", 'Dairy Queen', 'Del Taco', "Denny's", "Domino's", 'Dunkin', 'Dutch Bros',
  'Einstein Bros', 'El Pollo Loco', 'Farmer Boys', 'Firehouse Subs', 'Five Guys', 'Golden Corral',
  "Hardee's", 'IHOP', 'In-N-Out Burger', 'Jack in the Box', 'Jamba Juice', "Jersey Mike's", "Jimmy John's",
  'Krispy Kreme', 'Little Caesars', "Long John Silver's", 'LongHorn Steakhouse', "McDonald's", 'Noodles & Company',
  'Olive Garden', 'Outback Steakhouse', 'Panda Express', 'Panera Bread', "Papa John's", "Peet's Coffee",
  'Pizza Hut', 'Popeyes', 'Qdoba', "Raising Cane's", 'Red Lobster', 'Red Robin', 'Ruby Tuesday', 'Shake Shack',
  'Smoothie King', 'Starbucks', 'Taco Bell', 'Taco John’s', 'Taco Time', 'Texas Roadhouse', 'TGI Fridays',
  'Tim Hortons', 'Tropical Smoothie Cafe', 'Waffle House', "Wendy's", 'Whataburger', 'White Castle', 'Wingstop',
  "Zaxby's",
  // Groceries and shops
  'Albertsons', 'ALDI', 'Best Buy', "BJ's Wholesale", 'Costco Wholesale', 'CVS Pharmacy', 'Dollar General',
  'Dollar Tree', 'Family Dollar', 'FedEx Office', 'Food Lion', 'Fred Meyer', 'Harris Teeter', 'H-E-B',
  'Home Depot', 'Hy-Vee', 'IKEA', 'Kroger', "Lowe's", 'Meijer', 'Office Depot', 'OfficeMax', 'Publix', 'Ralphs',
  'Rite Aid', 'Safeway', "Sam's Club", 'ShopRite', 'Smart & Final', 'Sprouts Farmers Market', 'Stop & Shop',
  "Trader Joe's", 'UPS Store', 'Walgreens', 'Walmart', 'Wegmans', 'Whole Foods Market', 'WinCo Foods',
  'Winn-Dixie',
  // Fuel
  'ampm', "Buc-ee's", "Casey's", 'Chevron', 'Circle K', 'Cumberland Farms', 'ExxonMobil', 'Flying J', 'GetGo',
  'Jiffy Lube', 'KwikTrip', 'Kwik Trip', "Love's Travel Stop", 'Maverik', 'Phillips 66', 'Pilot Travel Center',
  'QuikTrip', 'RaceTrac', 'Sheetz', 'Sinclair', 'Sunoco', 'Texaco', 'Valero', 'Wawa', '7-Eleven',
  // Hotels
  'Best Western', 'Candlewood Suites', 'Comfort Inn', 'Comfort Suites', 'Country Inn & Suites', 'Courtyard by Marriott',
  'Crowne Plaza', 'Days Inn', 'DoubleTree', 'Drury Inn', 'Embassy Suites', 'Extended Stay America',
  'Fairfield by Marriott', 'Fairfield Inn', 'Four Points by Sheraton', 'Hampton Inn', 'Hilton Garden Inn', 'Holiday Inn Express',
  'Holiday Inn', 'Home2 Suites', 'Homewood Suites', 'Howard Johnson', 'Hyatt House', 'Hyatt Place', 'Hyatt Regency',
  'La Quinta', 'Marriott', 'Motel 6', 'Quality Inn', 'Radisson', 'Ramada', 'Red Roof Inn', 'Residence Inn',
  'Sheraton', 'Sleep Inn', 'SpringHill Suites', 'Staybridge Suites', 'Super 8', 'TownePlace Suites',
  'Travelodge', 'Tru by Hilton', 'Westin',
  // Getting there and about
  'Alamo Rent A Car', 'Avis Rent A Car', 'Budget Rent A Car', 'Dollar Rent A Car', 'Enterprise Rent-A-Car',
  'National Car Rental', 'Thrifty Car Rental', 'Alaska Airlines', 'American Airlines', 'Allegiant Air',
  'Delta Air Lines', 'Frontier Airlines', 'Hawaiian Airlines', 'JetBlue', 'Southwest Airlines', 'Spirit Airlines',
  'United Airlines', 'Amtrak', 'Greyhound', 'SpotHero', 'ParkMobile',
]
const PLAIN = [
  'Alamo', 'Applebee’s', 'ARCO', 'Avis', 'BP', 'Conoco', 'Costa Vida', 'Costco', 'Courtyard', 'CVS', 'Enterprise', 'Exxon',
  'Fairfield',   'FedEx', 'Hertz', 'Hilton', 'Hyatt', 'In-N-Out', 'Jamba', 'KFC', 'Lyft', 'Marathon', 'Mobil', 'Panera', 'Pilot', 'QT',
  'Sbarro', 'Shell', 'Sixt', 'Sonic', 'Speedway', 'Staples', 'Subway', 'Target', 'Uber', 'USPS',
]

/** The letters and digits of a word, with the digits OCR swaps for letters put back. */
function key(s: string): string {
  return fold(s)
    .replace(/[^a-z0-9]/g, '')
    .replace(/0/g, 'o')
    .replace(/[1|]/g, 'l')
}

interface Brand {
  name: string
  key: string
  clear: boolean
}
const BRANDS: Brand[] = [
  ...CLEAR.map((name) => ({ name, key: key(name), clear: true })),
  ...PLAIN.map((name) => ({ name, key: key(name), clear: false })),
]
  // The longest first: "Hilton Garden Inn" before "Hilton".
  .sort((a, b) => b.key.length - a.key.length)

/** Whether two strings differ by at most one letter wrong, missing or added. */
function withinOneLetter(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  let j = 0
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++
  return Math.max(a.length, b.length) - i - j <= 1
}

// A name this long still reads as itself with a letter wrong. A shorter one
// becomes another word: "Shell" and "Shelf".
const LONG_NAME = 7
// Words one letter from a chain's name: "Domingos" is Portuguese for Sundays,
// and part of many a street and town, not "Domino's".
const OTHER_WORDS = new Set(['domingos', 'domingo'])
const MOST_WORDS = 5

/**
 * The chain a line names, if any. With `header`, the line is one of the first
 * on the receipt, where the PLAIN names count too.
 */
export function brandIn(line: string, header: boolean): string | undefined {
  const words = line.split(/[\s./@]+/).map(key).filter(Boolean)
  const runs = new Set<string>()
  // Those that begin the line.
  const leading = new Set<string>()
  for (let i = 0; i < words.length; i++) {
    let run = ''
    for (let n = 0; n < MOST_WORDS && i + n < words.length; n++) {
      run += words[i + n]
      runs.add(run)
      if (i === 0) leading.add(run)
    }
  }
  // Loyalty points, a card or an app of the name: someone else's receipt.
  const aside = /\b(?:points?|rewards?|honors|bonvoy|gift ?card|card)\b/i.test(line)
  for (const brand of BRANDS) {
    if (!brand.clear && (!header || aside || words.length > 4)) continue
    const within = brand.clear ? runs : leading
    if (within.has(brand.key)) return brand.name
    if (brand.key.length < LONG_NAME) continue
    for (const run of within) {
      if (OTHER_WORDS.has(run)) continue
      // The letter missing may be a word of its own: "Circle" is not "Circle K".
      if (run.length < brand.key.length && / \w$/.test(brand.name)) continue
      if (withinOneLetter(run, brand.key)) return brand.name
    }
  }
  return undefined
}
