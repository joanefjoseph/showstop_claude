/**
 * Everything artist-specific lives in this file. The stop id must match the event id in
 * fanclub-demo/src/db/tourSeed.ts (FUGEES_STOPS).
 */
export const ARTIST = "FUGEES";
export const TOUR_NAME = "30th Anniversary of The Score";
export const TOUR_YEAR = "2026";
export const FAN_CLUB = "Fugees Fan Club";
export const TAGLINE = "Ready or not, Brooklyn. The Fugees are coming home. One night only.";

export type SaleType = "PRESALE" | "GENERAL";

export interface TourStop {
  id: string;
  city: string;
  country: string;
  venue: string;
  /** PRESALE dates need a fan-club membership with presale access; GENERAL dates need any active account */
  saleType: SaleType;
}

export const STOPS: readonly TourStop[] = [
  { id: "fugees-brooklyn", city: "Brooklyn", country: "NY", venue: "Barclays Center", saleType: "GENERAL" },
];

export function findStop(id: string | null): TourStop {
  return STOPS.find((s) => s.id === id) ?? STOPS[0];
}

/** The standing general-admission section; every other section has assigned seats (e.g. A11). */
export const GA_SECTION = "Floor";
export const GA_MAX_PER_ORDER = 4;

/** Post-purchase offers on the ticket page (shown only to someone who just bought). */
export const ADDONS = {
  merch: {
    name: "Fug30s Bundle: Tee + The Score on Vinyl",
    price: 65,
    regular: 90,
    blurb: "Limited 30th anniversary tee and The Score on vinyl, discounted for ticket holders only. Pick it up at the merch stand.",
  },
  vip: {
    name: "VIP Upgrade",
    price: 150,
    perks: ["Early entry, 90 minutes before doors", "Soundcheck access", "Laminate and commemorative poster"],
  },
} as const;

/** Tour page FAQ (2A) */
export const FAQ: readonly { q: string; a: string }[] = [
  { q: "When do tickets go on sale?", a: "Tickets for Brooklyn are on sale now. One night only at Barclays Center, December 17." },
  { q: "How many tickets can I buy?", a: "Up to 4 tickets per order." },
  { q: "What time are doors and showtime?", a: "Doors open at 6:30 PM and the show starts at 8:00 PM. Check Barclays Center's website for any changes." },
  { q: "Is there an age limit?", a: "All ages are welcome. Guests under 14 must be accompanied by an adult." },
  { q: "Where will I find my tickets after I buy?", a: "Your tickets are delivered digitally to your account right after checkout. There is nothing to print." },
  { q: "Can I get a refund or transfer my tickets?", a: "All sales are final. If a show is cancelled or rescheduled, you will be contacted about refund options." },
  { q: "I need accessible seating. Who do I contact?", a: "Please contact the Barclays Center box office directly for accessible seating and accommodations." },
];
