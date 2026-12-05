import { site, SITE_URL } from "@/lib/site";
import { amenities, faqs, floorPlans, img, travelTiers } from "@/lib/content";

/**
 * schema.org JSON-LD for search engines and AI answer engines (GEO).
 * Rendered once in the root layout as a single @graph.
 */
export function StructuredData() {
  const url = `${SITE_URL}/`;
  const abs = (p: string) => `${SITE_URL}${p}`;
  const placeId = `${url}#residence`;

  const address = {
    "@type": "PostalAddress",
    streetAddress: `${site.geo.street}, ${site.geo.locality}`,
    addressLocality: site.geo.city,
    addressRegion: site.geo.region,
    postalCode: site.geo.postalCode,
    addressCountry: site.geo.country,
  };
  const geo = { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng };

  const graph = [
    { "@type": "WebSite", "@id": `${url}#website`, url, name: site.shortTitle, inLanguage: site.lang, description: site.description, publisher: { "@id": `${url}#tribeca` } },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: site.title,
      description: site.description,
      inLanguage: site.lang,
      isPartOf: { "@id": `${url}#website` },
      about: { "@id": placeId },
      primaryImageOfPage: { "@type": "ImageObject", url: abs(site.ogImage), width: 1200, height: 630 },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      dateModified: "2026-12-05",
      // GEO: tell voice / AI answer engines which parts of the page answer questions best
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".h2-sub", "#faq .qa"] },
    },
    { "@type": "Organization", "@id": `${url}#tribeca`, name: site.developer.name, url: "https://tribecadevelopers.com/" },
    { "@type": "Organization", "@id": `${url}#ira`, name: site.developer.partner },
    { "@type": "Organization", "@id": `${url}#promoter`, name: site.reraPromoter, description: `TS RERA registered promoter of ${site.name} (${site.rera})` },
    {
      "@type": "Place",
      "@id": `${url}#location`,
      name: `${site.geo.street}, ${site.geo.locality}, ${site.geo.city}`,
      address,
      geo,
      hasMap: site.geo.mapsUrl,
      containedInPlace: { "@type": "City", name: "Hyderabad" },
    },
    {
      "@type": "ApartmentComplex",
      "@id": placeId,
      name: site.name,
      alternateName: `${site.name} — ${site.tagline}`,
      description: site.description,
      url,
      image: [abs(site.ogImage), abs(img("towers.jpg")), abs(img("masterplan.jpg"))],
      address,
      geo,
      hasMap: site.geo.mapsUrl,
      containedInPlace: { "@id": `${url}#location` },
      brand: { "@type": "Brand", name: "Trump" },
      creator: [{ "@id": `${url}#tribeca` }, { "@id": `${url}#ira` }, { "@id": `${url}#promoter` }],
      numberOfAccommodationUnits: 456,
      amenityFeature: amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
      additionalProperty: [
        { "@type": "PropertyValue", name: "Land area", value: "4.05 acres (16,389.76 sq. m, as per TS RERA)" },
        { "@type": "PropertyValue", name: "Towers", value: "Two 65-storey towers joined by a sky bridge at the 28th floor" },
        { "@type": "PropertyValue", name: "Clubhouse & sky amenities", value: 240000, unitText: "sq. ft" },
        { "@type": "PropertyValue", name: "Residence sizes", value: "3,600–12,250 sq. ft (3.5, 4, 4.5 & 6 BHK)" },
        { "@type": "PropertyValue", name: "Park frontage", value: "3.29-acre HMDA park" },
        { "@type": "PropertyValue", name: "TS RERA registration", value: site.rera },
        { "@type": "PropertyValue", name: "RERA promoter", value: site.reraPromoter },
        { "@type": "PropertyValue", name: "HMDA plan approval", value: site.hmda },
        { "@type": "PropertyValue", name: "Proposed completion (TS RERA)", value: site.reraCompletion },
        ...travelTiers.slice(1).flatMap((t) => t.places.map((p) => ({ "@type": "PropertyValue", name: `Drive to ${p}`, value: t.time, unitText: "minutes" }))),
      ],
    },
    ...floorPlans.map((p) => ({
      "@type": "Apartment",
      "@id": `${url}#${p.name.replace(/\s/g, "").toLowerCase()}`,
      name: `${site.name} ${p.name} ${p.em}`,
      containedInPlace: { "@id": placeId },
      description: `${p.name} ${p.em} — ${p.sizeLabel} sq. ft saleable area, ${p.units} residences (as registered with TS RERA ${site.rera}).`,
      floorSize: { "@type": "QuantitativeValue", minValue: p.size, value: p.size, unitCode: "FTK", unitText: "sq. ft" },
      address,
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: p.size * site.eoiRate,
        description: `Indicative priority EOI value from ₹${site.eoiRate.toLocaleString("en-IN")}/sq. ft; excludes statutory charges and taxes.`,
        availability: "https://schema.org/PreOrder",
        url: `${url}#residences`,
      },
    })),
    {
      "@type": "RealEstateListing",
      "@id": `${url}#listing`,
      url,
      name: site.title,
      description: site.description,
      inLanguage: site.lang,
      about: { "@id": placeId },
      image: abs(site.ogImage),
      offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: site.priceFrom, availability: "https://schema.org/PreOrder", itemOffered: { "@id": placeId } },
    },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: site.name, item: url }] },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
