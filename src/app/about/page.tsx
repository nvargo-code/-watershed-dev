import type { Metadata } from "next";
import FAQ from "@/src/components/FAQ";
import { aboutFaqs } from "@/src/lib/faqs";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Learn about Watershed Development Group — a coalition of real estate professionals delivering development consulting services in Austin and Dallas-Fort Worth, Texas.",
};

const values = [
  "Well-located, purpose-driven real estate",
  "Meticulous attention to design and detail",
  "Disciplined capital stewardship",
  "Community-first development philosophy",
  "Transparent partnership with investors",
  "Vertically integrated execution capability",
];

const trackRecord = [
  {
    name: "Mixed-Use Plan Execution",
    location: "Pflugerville, TX",
    type: "$1.2B Mixed-Use Master Plan — 46 Acres",
    desc: "Managed the master plan budget and planning process for a walkable mixed-use urban village, from the first concept drawing through the preliminary subdivision plan and final plat of the first buildable lot. Vacated a county right-of-way, secured TxDOT and federal stream permits, and advanced annexation into a TIRZ to fund garages, roads, and infrastructure.",
  },
  {
    name: "Mixed-Use Entitlement",
    location: "East Riverside Corridor, Austin, TX",
    type: "97-Acre Urban District Rezoning",
    desc: "Drove the rezoning and master planning of a 97-acre site planned for 2.65 million square feet of commercial space and more than 2,600 residential units. Ran a national RFP to hire Sasaki as land planner, assembled the mobility and entitlement team, and led the effort through City Council approval after a three-year public process.",
  },
  {
    name: "Structured Wrap",
    location: "East Riverside, Austin, TX",
    type: "354-Unit Class A Multifamily",
    desc: "Managed the design team through construction documents and site and building permits, helped raise the full capital stack (senior debt, mezzanine debt, and common equity), closed financing, managed RFIs and bank draws during construction, and negotiated and oversaw property management through lease-up.",
  },
  {
    name: "Surface-Parked Urban Garden",
    location: "Pflugerville, TX",
    type: "272-Unit Multifamily — HUD 221(d)(4)",
    desc: "Selected the site within a 46-acre mixed-use master plan, hired and managed the design team through permitting, and secured HUD 221(d)(4) construction-to-permanent financing before breaking ground and supporting the owner's representative through construction.",
  },
  {
    name: "Student Housing with Subgrade Podium Parking",
    location: "West Campus, Austin, TX",
    type: "136-Unit / 273-Bed Student Housing",
    desc: "Brought in late in design to finalize and capitalize the project: identified the senior lender and the family-office equity partner, closed financing, and broke ground. The property was 100% preleased by delivery.",
  },
  {
    name: "High-Rise Planning",
    location: "Rainey Street District, Austin, TX",
    type: "250-Unit Residential Tower",
    desc: "Identified the off-market site, put it under contract, packaged the equity offering, and closed on the land. Assembled and managed the design team for a 27-story residential tower over structured parking and submitted for permit with the City of Austin.",
  },
  {
    name: "Transit-Corridor Condominiums",
    location: "South Congress, East 7th Street & Burnet Road, Austin, TX",
    type: "20, 19 & 36-Unit Infill Projects",
    desc: "Selected sites near Austin's bus rapid transit and rail stations, managed design and permitting, raised senior debt and equity, closed financing, and oversaw construction for three infill condominium buildings, including ground-floor retail on Burnet Road.",
  },
];

const milestones = [
  { year: "2019", title: "Watershed Founded", desc: "Nathan Vargo founds Watershed Development Group in Austin, Texas, after a decade leading development for Austin firms." },
  { year: "2019", title: "Detroit Acquisition", desc: "Acquires a 1920s brick apartment property in Midtown Detroit with Moontower Capital for a historic value-add restoration." },
  { year: "2021", title: "Sylvan Replat", desc: "Completes the replat of the Sylvan luxury single-family subdivision in East Travis Heights, Austin — ultimately more than 10x equity growth." },
  { year: "2022", title: "North Texas Lot Program", desc: "Launches a single-family lot development program in Grayson and Collin Counties with Mitchell Development, delivering finished lots to national homebuilders." },
  { year: "2023", title: "Kramer Sold", desc: "Sells the Kramer office-to-education covered land project near The Domain at a 7x+ deal-level equity multiple (3.5x to investors)." },
  { year: "2023", title: "Detroit Stabilized", desc: "Detroit restoration reaches stabilization, with rents on renovated units up 3x." },
  { year: "2025", title: "Studio Haus Opens", desc: "Opens Studio Haus in August 2025 — a 60-key hospitality project in Austin's East 6th Street transit-oriented district." },
];

const focusAreas = [
  {
    title: "Multifamily",
    desc: "Watershed pursues multifamily development in urban and suburban Texas markets where demographics, employment growth, and housing supply constraints create durable demand fundamentals.",
  },
  {
    title: "Single-Family Subdivisions",
    desc: "We identify and develop residential subdivision opportunities in the path of growth, partnering with regional and national homebuilders to deliver finished lots in high-demand submarkets.",
  },
  {
    title: "Creative Covered Land",
    desc: "Our proprietary strategy acquires income-producing assets with embedded optionality — properties that generate current cash flow while preserving future development upside as markets evolve.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-[#0b1220] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Who We Are</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white uppercase leading-tight max-w-3xl">
            Built on Purpose.<br />Driven by Results.
          </h1>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Mission</p>
            <h2 className="text-4xl font-black text-[#0b1220] uppercase leading-tight mb-6">Our Philosophy</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              We believe that community is about people. We believe in real estate that is well located, carefully designed, and that delivers both a lifestyle and a purpose.
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              We make it our mission to sculpt a profound environment by focusing on the details that make a place special — from the positioning of a building on its site, to the mix of uses that animate a neighborhood, to the long-term stewardship of assets in service of the communities they anchor.
            </p>
            <p className="text-gray-600 leading-relaxed">
              That same discipline applies to every consulting engagement we take on. When we work on behalf of a client, we bring the same rigor, creativity, and accountability we apply to our own balance sheet.
            </p>
          </div>

          <div className="bg-[#EDF2F7] p-10">
            <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-6">Our Principles</p>
            <ul className="space-y-4">
              {values.map((v) => (
                <li key={v} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-[#0076B6] mt-0.5 shrink-0" />
                  <span className="text-gray-700 text-sm leading-relaxed">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* About Watershed */}
      <section className="py-20 bg-[#0b1220]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-4">About Watershed</p>
            <h2 className="text-4xl font-black text-white uppercase leading-tight mb-6">
              A Coalition of Professionals
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Watershed Development Group is a coalition of professionals dedicated to making a meaningful difference for our communities and our investors. We strategically focus on acquiring and developing projects in prime locations across three property categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {focusAreas.map((area) => (
              <div key={area.title} className="bg-[#162035] p-8">
                <div className="w-8 h-0.5 bg-[#0076B6] mb-6" />
                <h3 className="text-white text-xl font-bold uppercase mb-4">{area.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Leadership</p>
          <h2 className="text-4xl font-black text-[#0b1220] uppercase leading-tight mb-14">The Founder</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Headshot */}
            <div className="relative aspect-[3/4] overflow-hidden bg-[#0b1220]">
              <Image
                src="/Images/Vargo Headshot/generated-image (1).png"
                alt="Nathan Vargo — Founder, Watershed Development Group"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0b1220] to-transparent">
                <p className="text-white font-black text-xl uppercase">Nathan &ldquo;Nate&rdquo; Vargo</p>
                <p className="text-[#0076B6] text-xs tracking-widest uppercase mt-1">Founder &amp; Developer</p>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex items-center gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-black text-[#0b1220] uppercase">Nathan &ldquo;Nate&rdquo; Vargo</h3>
                  <p className="text-[#0076B6] text-sm font-semibold uppercase tracking-widest">Founder &amp; Developer</p>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Nathan Vargo is an experienced commercial property developer with an intimate understanding of capital markets. His career in real estate spans from 2008, during which he has held key principal and development executive positions across a broad range of asset classes and transaction structures.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Over his career, Mr. Vargo has transacted, developed, and planned more than $1 billion in real estate assets — including multifamily, mixed-use projects, warehouse facilities, and residential housing across Texas and beyond.
              </p>
              <p className="text-gray-600 leading-relaxed">
                He brings extensive hands-on industry knowledge and has been meaningfully involved in several transcendent projects in the greater Texas market, with deep expertise in the Austin and Dallas-Fort Worth metroplex. His experience spans ground-up construction, adaptive reuse, value-add repositioning, and large-scale residential subdivision development.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Mr. Vargo founded Watershed Development Group to bring institutional-quality development expertise to projects of all sizes — and to create a consulting platform that gives developers, investors, and landowners access to the same rigor applied to Watershed&rsquo;s own portfolio.
              </p>
              <p className="text-gray-600 leading-relaxed">
                In 2026, Mr. Vargo was appointed to the City of Van Alstyne&rsquo;s Capital Improvement Projects Committee, advising City Council on impact fee implementation, and serves on the Van Alstyne Economic Development Corporation task force advising on land use and zoning for EDC-owned property.
              </p>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {[
                  { value: "$1B+", label: "Transacted, Developed & Planned" },
                  { value: "2008", label: "Career Began" },
                  { value: "Texas", label: "Primary Market" },
                  { value: "All Asset Classes", label: "Experience" },
                ].map((stat) => (
                  <div key={stat.label} className="border-t-2 border-[#0076B6] pt-3">
                    <p className="font-black text-[#0b1220] text-lg">{stat.value}</p>
                    <p className="text-gray-500 text-xs uppercase tracking-wide mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder track record */}
      <section className="py-20 bg-[#EDF2F7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Before Watershed</p>
            <h2 className="text-4xl font-black text-[#0b1220] uppercase leading-tight mb-6">Founder&rsquo;s Track Record</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Before founding Watershed in 2019, Nathan Vargo spent a decade leading development in Austin — as Senior Vice President of Development at Presidium Group (2015–2019), where he built a team of eight, managed a $1 billion development pipeline, and negotiated more than $100 million in Tax Increment Reinvestment Zone (TIRZ) financing, and as Director of Development at LD&amp;C, now Pearlstone Partners (2010–2015). Selected projects:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trackRecord.map((p) => (
              <div key={p.name} className="bg-white p-8 border-t-2 border-[#0076B6]">
                <p className="text-[#0076B6] text-xs font-semibold uppercase tracking-widest mb-3">{p.type}</p>
                <h3 className="text-xl font-black text-[#0b1220] uppercase leading-tight mb-1">{p.name}</h3>
                <p className="text-gray-400 text-xs uppercase tracking-wide mb-4">{p.location}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-[#0b1220]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Since 2019</p>
            <h2 className="text-4xl font-black text-white uppercase leading-tight">Watershed Milestones</h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {milestones.map((m) => (
              <li key={m.title} className="bg-[#162035] p-8">
                <p className="text-[#0076B6] text-3xl font-black mb-4">{m.year}</p>
                <h3 className="text-white text-lg font-bold uppercase mb-3">{m.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{m.desc}</p>
              </li>
            ))}
            <li className="bg-[#0076B6] p-8 flex flex-col justify-between">
              <p className="text-white text-3xl font-black mb-4">Next</p>
              <div>
                <h3 className="text-white text-lg font-bold uppercase mb-3">Your Project</h3>
                <Link href="/contact" className="inline-flex items-center gap-2 text-white text-sm font-semibold uppercase tracking-wide underline hover:no-underline">
                  Start a Conversation <ArrowRight size={14} />
                </Link>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <FAQ items={aboutFaqs} tone="gray" title="About Watershed" intro="Background on Watershed Development Group, its founder, and its track record since 2019." />

      {/* CTA */}
      <section className="py-20 bg-[#0076B6]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white uppercase mb-4">Ready to Work Together?</h2>
          <p className="text-white/80 mb-8 text-lg">Whether you&rsquo;re a developer, investor, or landowner — Watershed brings the expertise to move your project forward.</p>
          <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-[#0b1220] text-white font-semibold uppercase tracking-wide hover:bg-[#162035] transition-colors">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
