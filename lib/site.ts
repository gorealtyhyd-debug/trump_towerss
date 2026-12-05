/**
 * Site-wide settings used by metadata, structured data, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL in `.env.production` to the real domain before building,
 * e.g. NEXT_PUBLIC_SITE_URL=https://www.your-domain.in
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://trumptowerskokapet.in").replace(/\/$/, "");

export const site = {
  name: "Trump Towers Hyderabad",
  tagline: "A Global Icon Arrives in Kokapet Financial District",
  title: "Trump Towers Hyderabad, Kokapet — 3.5, 4, 4.5 & 6 BHK Branded Residences from ₹5.83 Cr",
  shortTitle: "Trump Towers Hyderabad, Kokapet",
  description:
    "Trump Towers Hyderabad — launched by Tribeca Developers with Ira Realty on Golden Mile Road, Kokapet: two 65-storey (approx. 800 ft) towers joined by a sky bridge at the 28th floor. 456 branded 3.5, 4, 4.5 & 6 BHK residences (3,600–12,250 sq. ft) on 4.05 acres facing the 3.29-acre HMDA park, with a 2.4 lakh sq. ft clubhouse and sky amenities. From ₹5.83 Cr. Priority EOI from ₹16,200/sq. ft. TS RERA P02400010871.",
  keywords: [
    "Trump Towers Hyderabad",
    "Trump Towers Kokapet",
    "Trump Towers Golden Mile Road",
    "branded residences Hyderabad",
    "luxury apartments Kokapet",
    "3.5 BHK Kokapet",
    "4 BHK Kokapet",
    "4.5 BHK Kokapet",
    "6 BHK sky duplex Hyderabad",
    "ultra luxury apartments Financial District",
    "Tribeca Developers Hyderabad",
    "Trump Towers EOI",
    "TS RERA P02400010871",
  ],
  locale: "en_IN",
  lang: "en-IN",
  rera: "P02400010871",
  reraPromoter: "IRA The Edge Developers LLP",
  hmda: "003115/HMDA/00896/SWBP/SKP1/2025",
  reraCompletion: "15 September 2031", // TS RERA proposed date of completion
  geo: {
    lat: 17.385,
    lng: 78.324,
    street: "Golden Mile Road",
    locality: "Kokapet",
    city: "Hyderabad",
    region: "Telangana",
    regionCode: "IN-TG",
    postalCode: "500075",
    country: "IN",
    mapsUrl: "https://maps.google.com/?q=Trump+Towers+Hyderabad,+Golden+Mile+Road,+Kokapet,+Hyderabad",
    embedUrl:
      "https://maps.google.com/maps?q=Trump+Towers+Hyderabad,+Golden+Mile+Road,+Kokapet,+Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  developer: { name: "Tribeca Developers", partner: "Ira Realty" },
  priceFrom: 58320000, // INR — 3,600 sq. ft × ₹16,200 = ₹5.83 Cr onwards
  eoiRate: 16200, // ₹ / sq. ft
  launchRate: 17000, // ₹ / sq. ft
  eoiSlots: 22,
  /** Replace with the channel partner's real WhatsApp number (digits only, with country code). */
  whatsapp: "",
  disclaimer:
    "Disclaimer: This website is meant only for information purposes. It should not be considered an official site. This website belongs to an authorised channel partner. Images are artistic impressions; specifications, prices and plans are indicative and subject to change.",
  ogImage: "/og-image.jpg",
} as const;
