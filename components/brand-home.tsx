import type { ReactNode } from "react";
import { BrandLockup } from "./brand-lockup";

type Brand = "parent" | "walks" | "rides" | "drives";
type NavLink = { label: string; href: string };
const home = "https://www.beyondthestops.com";
const brands = [
  { label: "Walks", href: home + "/walks" },
  { label: "Rides", href: home + "/rides" },
  { label: "Drives", href: home + "/drives" },
];

const brandUrl = (brand: Brand) => brand === "parent" ? home + "/" : home + "/" + brand;
const contactUrl = (brand: Brand) => home + "/contact?brand=" + (brand === "parent" ? "general" : brand);

export function BrandFooter({ brand, links, description }: {brand: Brand; links: NavLink[]; description: string}) {
  return <footer className="bts-home-footer">
    <div className="bts-home-width bts-home-footer-grid">
      <div>
        <a href={brandUrl(brand)}><BrandLockup brand={brand} inverse /></a>
        <p>{description}</p>
      </div>
      <nav aria-label={brand === "parent" ? "Explore experiences" : "Explore this brand"}>
        <h2>Explore</h2>
        {brand === "parent" ? brands.map(link => <a href={link.href} key={link.href}>{link.label}</a>) : links.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}
        {brand !== "parent" && <a href={contactUrl(brand)}>Get in touch</a>}
      </nav>
      <nav aria-label={brand === "parent" ? "Contact Beyond the Stops" : "Beyond the Stops brands"}>
        <h2>{brand === "parent" ? "Contact" : "Beyond the Stops"}</h2>
        {brand === "parent" ? <><a href={contactUrl(brand)}>Get in touch</a><a href="mailto:hello@beyondthestops.com">hello@beyondthestops.com</a></> : <>
          <a href={home}>All experiences</a>
          {brands.filter(link => link.href !== brandUrl(brand)).map(link => <a href={link.href} key={link.href}>{link.label}</a>)}
        </>}
      </nav>
    </div>
    <div className="bts-home-width bts-home-copyright">© {new Date().getFullYear()} Beyond the Stops</div>
  </footer>;
}

export function BrandHome({ brand, primary, links, description, children }: {
  brand: Brand; primary?: NavLink; links: NavLink[]; description: string; children: ReactNode;
}) {
  return (
    <div className={`bts-home bts-home--${brand}`}>
      <header className="bts-home-header">
        <div className="bts-home-width bts-home-header-inner">
          <a href={brandUrl(brand)} aria-label={brand === "parent" ? "Beyond the Stops home" : `Beyond the Stops ${brand} home`}><BrandLockup brand={brand} /></a>
          <nav aria-label="Main navigation">
            <a href={home}>All experiences</a>
            <a href={contactUrl(brand)}>Get in touch</a>
            {primary && <a className="bts-home-button" href={primary.href}>{primary.label}</a>}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <BrandFooter brand={brand} links={links} description={description}/>
    </div>
  );
}

export function HomeHero({ title, intro, primary, secondary, image, alt, contain, visual }: {
  title: string; intro: string; primary?: NavLink; secondary?: NavLink; image?: string | null; alt?: string; contain?: boolean; visual?: ReactNode;
}) {
  return <section className="bts-home-width bts-home-hero">
    <div className="bts-home-hero-copy">
      <h1>{title}</h1>
      <p>{intro}</p>
      {(primary || secondary) && <div className="bts-home-actions">
        {primary && <a className="bts-home-button" href={primary.href}>{primary.label}</a>}
        {secondary && <a className="bts-home-button bts-home-button--outline" href={secondary.href}>{secondary.label}</a>}
      </div>}
    </div>
    <div className={`bts-home-hero-visual${contain ? " bts-home-hero-visual--contain" : ""}`}>
      {image ? <img src={image} alt={alt || ""} fetchPriority="high" /> : visual || <div className="bts-home-hero-fallback"><p>Every journey has a story.</p></div>}
    </div>
  </section>;
}

export function HomeSection({ title, intro, link, id, children }: {
  title: string; intro?: string; link?: NavLink; id?: string; children: ReactNode;
}) {
  return <section className="bts-home-width bts-home-section" id={id}>
    <header className="bts-home-section-heading">
      <div><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
      {link && <a className="bts-home-text-link" href={link.href}>{link.label}</a>}
    </header>
    {children}
  </section>;
}

export function ExperienceCard({ title, description, meta, price, href, image, alt, contain, location, action }: {
  title: string; description?: string | null; meta?: string; price?: string; href: string; image?: string | null; alt?: string; contain?: boolean; location?: string; action: string;
}) {
  return <a className="bts-home-card" href={href}>
    {image && <div className={`bts-home-card-image${contain ? " bts-home-card-image--contain" : ""}`}><img src={image} alt={alt || ""} loading="lazy" /></div>}
    <div className="bts-home-card-body">
      {location && <p className="bts-home-card-location">{location}</p>}
      <h3>{title}</h3>
      {description && <p className="bts-home-card-description">{description}</p>}
      {(meta || price) && <p className="bts-home-card-meta">{meta}{meta && price && <span aria-hidden="true"> · </span>}{price && <strong>{price}</strong>}</p>}
      <span className="bts-home-text-link">{action}</span>
    </div>
  </a>;
}

export function HomeSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return <HomeSection id="how-it-works" title="How it works">
    <div className="bts-home-steps">
      {steps.map(step => <article key={step.title}><h3>{step.title}</h3><p>{step.text}</p></article>)}
    </div>
  </HomeSection>;
}

export function HomeCallout({ title, children, link, secondary }: { title: string; children: ReactNode; link?: NavLink; secondary?: NavLink }) {
  return <section className="bts-home-width bts-home-callout-wrap">
    <div className="bts-home-callout">
      <h2>{title}</h2>
      <div><div className="bts-home-callout-copy">{children}</div>{(link || secondary) && <div className="bts-home-actions">
        {link && <a className="bts-home-button" href={link.href}>{link.label}</a>}
        {secondary && <a className="bts-home-text-link" href={secondary.href}>{secondary.label}</a>}
      </div>}</div>
    </div>
  </section>;
}
