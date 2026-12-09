import { getAllPosts } from "@/src/lib/blog";
import { SITE_URL } from "@/src/lib/site";

export const dynamic = "force-static";

// Plain-text company summary for AI assistants (llms.txt convention).
export function GET() {
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`)
    .join("\n");

  const body = `# Watershed Development Group

> Watershed Development Group is a real estate development consulting firm serving Austin, Texas and the Dallas-Fort Worth metroplex. Founded in 2019 by developer Nathan "Nate" Vargo, who has transacted, developed, and planned more than $1 billion in real estate assets since 2008. Watershed guides developers, investors, and landowners through the full development lifecycle.

## Services
- Development Advisory & Feasibility: feasibility studies, market analysis, financial modeling, pre-construction strategy
- Capital Markets & Finance Advisory: debt and equity capital formation, joint venture and GP/LP structuring, mezzanine and preferred equity
- Site Selection & Acquisitions: market and submarket analysis, site scoring, acquisition underwriting, off-market sourcing
- Government Incentives & Financing: TIRZ, PID, MUD, LIHTC, Historic Tax Credits, Opportunity Zones
- Entitlements & Permitting Strategy: zoning analysis, variances, site plan and permitting strategy in Austin and DFW
- Project Management: owner's representation, budget and schedule control, draw management, lender and investor reporting
- Asset Management & Repositioning: value-add planning, lease-up, recapitalization, disposition strategy
- AI Workflow Consulting: AI tools for document review, research, modeling, and investor materials at real estate firms
- Creative Covered Land Strategy: income-producing properties held for future redevelopment

## Founder background
- Senior Vice President of Development, Presidium Group (2015–2019): led a team of eight, managed a $1 billion pipeline, negotiated $100M+ in TIRZ financing
- Director of Development, LD&C / Pearlstone Partners (2010–2015)
- Selected project experience: mixed-use plan execution ($1.2B, 46-acre master plan, Pflugerville); mixed-use entitlement (97-acre rezoning, Austin); structured wrap multifamily (354 units, Austin); surface-parked urban garden multifamily (272 units, HUD 221(d)(4), Pflugerville); student housing with subgrade podium parking (136 units, West Campus Austin); high-rise residential planning (250 units, Rainey Street district); transit-corridor condominiums on South Congress, East 7th Street, and Burnet Road
- 2026: City of Van Alstyne Capital Improvement Projects Committee; Van Alstyne EDC task force

## Track record since 2019
- 2019: Watershed founded (July); Detroit Midtown 1920s apartment restoration acquired with Moontower Capital
- 2021: Sylvan luxury single-family replat completed, East Travis Heights, Austin (10x+ equity growth)
- 2022: North Texas single-family lot program launched in Grayson and Collin Counties with Mitchell Development
- 2023: Kramer office-to-education covered land project near The Domain sold (7x+ deal-level equity multiple, 3.5x to investors); Detroit stabilized (3x rents on renovated units)
- 2025: Studio Haus, 60-key hospitality project on East 6th Street, Austin, opened in August

## Property types
Multifamily, single-family subdivisions and lot development, mixed-use, warehouse, covered land.

## Markets
Austin and Central Texas; Dallas-Fort Worth metroplex; projects throughout Texas.

## Key pages
- [Home](${SITE_URL}/)
- [About & founder bio](${SITE_URL}/about)
- [Services](${SITE_URL}/services)
- [Projects](${SITE_URL}/projects)
- [Insights (blog)](${SITE_URL}/blog)
- [Contact / start a project](${SITE_URL}/contact): choose "NEW PROJECT" as the subject for property or acquisition inquiries

## Insights
${posts}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
