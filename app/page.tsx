import { BrandLockup } from "@/components/brand-lockup";
import type { Metadata } from "next";
import { BrandFooter } from "@/components/brand-home";
import "./brand-home.css";
import "./umbrella.css";

export const metadata: Metadata = {
  title: { absolute: "Beyond the Stops | Walks, Rides & Drives" },
  description: "Discover the stories behind the places you pass. Guided walking tours, location-aware public transport experiences and future self-guided driving journeys.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Beyond the Stops",
    description: "Discover the stories beyond the familiar, however you travel.",
    url: "/",
    type: "website",
  },
};

const experiences = [
  { name: "Walks", href: "/walks", theme: "walks", description: "Explore on foot with a local guide. Discover the history, people and hidden stories behind familiar streets.", action: "Explore walks" },
  { name: "Rides", href: "/rides", theme: "rides", description: "See familiar journeys differently. Location-aware audio stories that unfold as you travel by bus, tram or train.", action: "Explore rides" },
  { name: "Drives", href: "/drives", theme: "drives", description: "Discover the places between destinations on self-guided road journeys. Currently in development.", action: "Coming soon" },
] as const;

export default function HomePage() {
  return (
    <div className="bts-home bts-home--parent umbrella-shell">
    <main className="umbrella">
      <header className="umbrella-header">
        <div className="umbrellaBrand"><BrandLockup /></div>
        <a className="umbrellaContact" href="/contact?brand=general">Get in touch</a>
      </header>
      <section className="umbrellaIntro">
        <h1>Every journey<br />has a story.</h1>
        <p>Discover the people, places and stories beyond the familiar — however you travel.</p>
      </section>
      <nav aria-label="Choose an experience" className="umbrellaOptions">
        {experiences.map((experience) => (
          <a key={experience.name} href={experience.href} className={`umbrellaOption umbrellaOption--${experience.theme}`}>
            <div>
              <h2>{experience.name}</h2>
              <p>{experience.description}</p>
            </div>
            <span className="umbrellaAction">{experience.action}</span>
          </a>
        ))}
      </nav>
    </main>
    <BrandFooter brand="parent" links={[]} description="Discover the people, places and stories beyond the familiar — however you travel." />
    </div>
  );
}
