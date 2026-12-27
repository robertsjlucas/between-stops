import { BrandLockup } from "@/components/brand-lockup";
import type { Metadata } from "next";
import "../umbrella.css";

export const metadata: Metadata = {
  title: "Drives — Coming soon",
  icons: { icon: "/branding/bts-drives.svg" },
  description: "Self-guided driving experiences are in development.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/drives" },
};

export default function DrivesPage() {
  return (
    <main className="umbrella umbrellaComingSoon">
      <a className="umbrellaBrand" href="/">
        <BrandLockup brand="drives" />
      </a>
      <section className="umbrellaIntro drivesIntro">
        <h1>Drives</h1>
        <p>Discover the places between destinations. Our self-guided driving journeys are currently in development.</p>
        <a className="umbrellaBack" href="/">← All experiences</a>
      </section>
    </main>
  );
}
