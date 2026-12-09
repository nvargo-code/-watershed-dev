import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import JsonLd from "@/src/components/JsonLd";

export type FaqItem = { q: string; a: string };

// Click-to-expand FAQ section. Uses native <details>, so every answer is in the
// page HTML (readable by search engines and AI assistants) without JavaScript.
// Also emits FAQPage structured data from the same questions.
export default function FAQ({
  items,
  title = "Frequently Asked Questions",
  eyebrow = "FAQ",
  intro,
  tone = "light",
  showCta = true,
}: {
  items: FaqItem[];
  title?: string;
  eyebrow?: string;
  intro?: string;
  tone?: "light" | "gray";
  showCta?: boolean;
}) {
  if (!items?.length) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className={`py-20 ${tone === "gray" ? "bg-[#EDF2F7]" : "bg-white"}`}>
      <JsonLd data={schema} />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div>
          <p className="text-[#0076B6] text-xs font-semibold tracking-[0.3em] uppercase mb-4">{eyebrow}</p>
          <h2 className="text-4xl font-black text-[#0b1220] uppercase leading-tight mb-6">{title}</h2>
          {intro && <p className="text-gray-600 leading-relaxed mb-8">{intro}</p>}
          {showCta && (
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#0076B6] hover:bg-[#005F94] text-white text-sm font-semibold uppercase tracking-wide transition-colors"
            >
              Ask Us Directly <ArrowRight size={16} />
            </Link>
          )}
        </div>
        <div className="lg:col-span-2 divide-y divide-gray-200 border-y border-gray-200">
          {items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-[#0b1220] font-bold leading-snug group-hover:text-[#0076B6] transition-colors">{f.q}</h3>
                <Plus size={18} className="text-[#0076B6] shrink-0 mt-0.5 transition-transform group-open:rotate-45" />
              </summary>
              <p className="text-gray-600 leading-relaxed pb-6 pr-10">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
