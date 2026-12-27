import type { Metadata } from "next";
import "../umbrella.css";

export const metadata: Metadata = {
  title: "Drives — Coming soon",
  description: "Self-guided driving experiences are in development.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/drives" },
};

export default function DrivesPage() {
  return (
    <main className="umbrella umbrellaComingSoon">
      <a className="umbrellaBrand" href="/">
        <img src="/branding/between-stops-logo-light.png?v=1" alt="" width="52" height="52" />
        <span>Beyond the Stops</span>
      </a>
      <section className="umbrellaIntro">
        <h1>Drives</h1>
        <p>Discover the places between destinations. Our self-guided driving journeys are currently in development.</p>
        <a className="umbrellaBack" href="/">← All experiences</a>
      </section>
    </main>
  );
}
