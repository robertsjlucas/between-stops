import type { Metadata } from "next";
import { BrandHome, HomeHero, HomeSection, ExperienceCard, HomeSteps, HomeCallout } from "@/components/brand-home";
import { loadPublishedExperiences, type PublicExperienceOption } from "@/lib/public-experiences";
import { chooseHomepageImages, loadHomepageImages } from "@/lib/homepage-images";
import { createPublicServerClient } from "@/lib/supabase/public-server";
import "../brand-home.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Self-guided audio tours by bus, tram and train",
  description: "Discover Edinburgh and beyond with location-aware audio tours on public transport. Explore bus and tram journeys, hear local stories and find free and paid experiences.",
  icons: { icon: "/branding/bts-rides.svg" },
  alternates: { canonical: "/rides" },
  openGraph: { title: "Beyond the Stops Rides | Public transport audio tours", description: "Explore self-guided audio journeys on buses, trams and trains.", type: "website", url: "/rides" },
  twitter: { card: "summary", title: "Beyond the Stops Rides | Public transport audio tours", description: "Discover stories as you travel by public transport." },
};

const browse = { label: "Find a journey", href: "/tours" };
const guides = { label: "Create a tour", href: "/guides" };
const signin = { label: "Guide sign in", href: "/login?next=/creator" };

function tourHref(option: PublicExperienceOption) {
  if (option.countrySlug && option.citySlug && option.slug) return `/${option.countrySlug}/${option.citySlug}/experiences/${option.slug}`;
  return `/tours?tour=${option.experience.id}`;
}

function formatPrice(option: PublicExperienceOption) {
  if (option.accessType === "free") return "Free";
  if (option.pricePence === undefined) return undefined;
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: option.currency }).format(option.pricePence / 100);
}

export default async function LandingPage() {
  const supabase = createPublicServerClient();
  const [tours, images] = await Promise.all([
    loadPublishedExperiences(supabase).catch(() => [] as PublicExperienceOption[]),
    loadHomepageImages(supabase, { city: "Edinburgh" }).catch(() => []),
  ]);
  const platformImages = chooseHomepageImages(images, "Edinburgh");
  const heroImage = platformImages.find(image => image.isHero) ?? platformImages[0];
  const shownTours = [...tours.filter(tour => tour.featuredRank !== undefined), ...tours.filter(tour => tour.featuredRank === undefined)].slice(0, 4);
  const heroTour = shownTours.find(tour => tour.coverImageUrl);

  return <BrandHome brand="rides" primary={browse} links={[browse, guides, signin]} description="Location-aware audio experiences that reveal the stories behind the places you pass.">
    <HomeHero title="Audio tours by bus, tram and train" intro="Discover the stories behind the places you pass. Listen as you travel, with audio experiences that unfold in sync with your location." primary={browse} secondary={{ label: "How it works", href: "#how-it-works" }} image={heroImage?.imageUrl || heroTour?.coverImageUrl} alt={heroImage?.altText || heroTour?.experience.title} />
    <HomeSection title="Explore journeys" intro="Choose a journey and discover the stories along the route." link={{label:"All journeys",href:"/tours"}}>
      {shownTours.length ? <div className="bts-home-card-grid">
        {shownTours.map(option => <ExperienceCard key={option.experience.id} title={option.experience.title} description={option.summary} href={tourHref(option)} image={option.coverImageUrl} alt={option.experience.title} location={[option.city,option.badge].filter(Boolean).join(" · ")} meta={option.experience.durationMinutes ? `About ${option.experience.durationMinutes} mins` : undefined} price={formatPrice(option)} action="View journey" />)}
      </div> : <p>Browse the full journey catalogue to see available experiences.</p>}
    </HomeSection>
    <HomeSteps steps={[
      { title: "Choose a journey", text: "Find an audio experience that follows the public transport route you want to take." },
      { title: "Get on board", text: "Start the experience when you are on board. Your location keeps the stories in sync with your journey." },
      { title: "Listen and look outside", text: "Use your headphones and discover the places, people and events as they come into view." },
    ]}/>
    <HomeCallout title="Create your own audio tour" link={guides} secondary={signin}>
      <p>Are you a guide or local storyteller? Turn the places and stories you know into an experience passengers can discover as they travel.</p>
    </HomeCallout>
  </BrandHome>;
}
