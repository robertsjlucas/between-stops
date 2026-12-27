import type { Metadata } from "next";
import { BrandHome, HomeHero, HomeSection, ExperienceCard } from "@/components/brand-home";
import "../brand-home.css";

export const metadata: Metadata = {
  title: "Drives — Coming soon",
  icons: { icon: "/branding/bts-drives.svg" },
  description: "Self-guided driving experiences are in development.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/drives" },
};

export default function DrivesPage() {
  return <BrandHome brand="drives" links={[{label:"Explore walks",href:"/walks"},{label:"Explore rides",href:"/rides"}]} description="Discover the places and stories between destinations on self-guided road journeys.">
    <HomeHero title="Self-guided driving journeys" intro="Discover the places between destinations. Our self-guided driving experiences are currently in development." primary={{label:"All experiences",href:"/"}} visual={<div className="bts-home-hero-fallback"><p>Coming soon</p></div>} />
    <HomeSection title="Explore today" intro="Discover the other ways to go Beyond the Stops while we develop Drives.">
      <div className="bts-home-card-grid">
        <ExperienceCard title="Walks" description="Discover local history and hidden stories with a guide on foot." href="/walks" action="Explore walks"/>
        <ExperienceCard title="Rides" description="Listen to location-aware audio stories on public transport." href="/rides" action="Explore rides"/>
      </div>
    </HomeSection>
  </BrandHome>;
}
