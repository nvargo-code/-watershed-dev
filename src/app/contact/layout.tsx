import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Watershed Development Group about a new project, development consulting, or a capital markets partnership in Austin or Dallas-Fort Worth, Texas.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
