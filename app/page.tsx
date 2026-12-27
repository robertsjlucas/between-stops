import type { Metadata } from "next";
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
    <main className="umbrella">
      <header className="umbrellaBrand">
        <img src="/branding/between-stops-logo-light.png?v=1" alt="" width="52" height="52" />
        <span>Beyond the Stops</span>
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
            <span className="umbrellaAction">{experience.action}<span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </nav>
    </main>
  );
}
