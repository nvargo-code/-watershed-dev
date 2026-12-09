import type { Metadata } from "next";
import FAQ from "@/src/components/FAQ";
import { contactFaqs } from "@/src/lib/faqs";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Watershed Development Group about a new project, development consulting, or a capital markets partnership in Austin or Dallas-Fort Worth, Texas.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <FAQ items={contactFaqs} tone="gray" title="Before You Reach Out" showCta={false} />
    </>
  );
}
