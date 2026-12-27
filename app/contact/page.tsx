import type { Metadata } from "next";
import { headers } from "next/headers";
import { BrandHome } from "@/components/brand-home";
import { ContactForm } from "@/components/contact-form";
import "../brand-home.css";
import "./contact.css";

export const metadata: Metadata = {
  title: "Get in touch",
  description: "Contact Beyond the Stops for general enquiries, guided walks, public transport audio tours or driving journeys.",
  alternates: { canonical: "/contact" },
};

type Brand = "general" | "walks" | "rides" | "drives";
const valid = (value: unknown): value is Brand => value === "general" || value === "walks" || value === "rides" || value === "drives";

async function detectBrand(value: unknown): Promise<Brand> {
  if (valid(value)) return value;
  try {
    const referrer = new URL((await headers()).get("referer") || "");
    if (referrer.hostname === "walks.beyondthestops.com") return "walks";
    if (!["www.beyondthestops.com","beyondthestops.com"].includes(referrer.hostname)) return "general";
    const segment = referrer.pathname.split("/")[1];
    if (valid(segment)) return segment;
    if (["tours","guides","uk","creator","login"].includes(segment)) return "rides";
  } catch { /* direct visit */ }
  return "general";
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ brand?: string | string[] }> }) {
  const {brand:queryBrand} = await searchParams;
  const brand = await detectBrand(queryBrand);
  return <BrandHome brand={brand === "general" ? "parent" : brand} links={[]} description="Discover the people, places and stories beyond the familiar — however you travel.">
    <section className="bts-home-width contact-layout">
      <div className="contact-intro">
        <h1>Get in touch</h1>
        <p>Have a question, a suggestion or just want to find out more? Send us a message.</p>
        <p>You can also email us directly at <a href="mailto:hello@beyondthestops.com">hello@beyondthestops.com</a>.</p>
      </div>
      <ContactForm sourceBrand={brand} />
    </section>
  </BrandHome>;
}
