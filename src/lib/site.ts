// Single source of truth for company facts used in structured data, sitemap and llms.txt.
export const SITE_URL = "https://www.watersheddevelopmentgroup.com";
export const SITE_NAME = "Watershed Development Group";

export const founder = {
  "@type": "Person",
  "@id": `${SITE_URL}/about#nathan-vargo`,
  name: "Nathan Vargo",
  alternateName: "Nate Vargo",
  jobTitle: "Founder & Developer",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/Images/Vargo%20Headshot/generated-image%20(1).png`,
  worksFor: { "@id": `${SITE_URL}/#organization` },
  sameAs: ["https://www.linkedin.com/in/nathan-vargo-8b99256"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Western Michigan University" },
  memberOf: { "@type": "Organization", name: "City of Van Alstyne Capital Improvement Projects Committee" },
  description:
    "Commercial real estate developer since 2008 who has transacted, developed, and planned more than $1 billion in real estate assets across Texas, including multifamily, mixed-use, warehouse, hospitality, and residential subdivisions.",
};

export const organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "Real estate development consulting firm serving Austin, Texas and the Dallas-Fort Worth metroplex: feasibility, capital markets, site selection, entitlements, government incentives (TIRZ, PID, MUD), project management, asset management, and AI workflow consulting.",
  foundingDate: "2019",
  founder,
  areaServed: [
    { "@type": "City", name: "Austin, Texas" },
    { "@type": "Place", name: "Dallas-Fort Worth Metroplex, Texas" },
    { "@type": "State", name: "Texas" },
  ],
  knowsAbout: [
    "Real estate development consulting",
    "Development feasibility studies",
    "Real estate capital markets",
    "Joint venture structuring",
    "Site selection and acquisitions",
    "Zoning and entitlements in Austin and DFW",
    "Tax Increment Reinvestment Zones (TIRZ)",
    "Public Improvement Districts (PID)",
    "Municipal Utility Districts (MUD)",
    "Opportunity Zones",
    "Multifamily development",
    "Single-family lot development",
    "Covered land investment",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Development Consulting Services",
    itemListElement: [
      "Development Advisory & Feasibility",
      "Capital Markets & Finance Advisory",
      "Site Selection & Acquisitions",
      "Government Incentives & Financing",
      "Entitlements & Permitting Strategy",
      "Project Management",
      "Asset Management & Repositioning",
      "AI Workflow Consulting",
      "Creative Covered Land Strategy",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, url: `${SITE_URL}/services` },
    })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "New project inquiries",
    url: `${SITE_URL}/contact`,
    areaServed: "US-TX",
  },
};
