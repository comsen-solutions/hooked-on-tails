import {
  RodReelServiceSchema,
  RodReelFAQSchema,
  BreadcrumbSchema,
} from "@/components/StructuredData";
import RodReelHero from "@/components/rod-and-reel/RodReelHero";
import Experience from "@/components/rod-and-reel/Experience";
import TripDetails from "@/components/rod-and-reel/TripDetails";
import BoatSection from "@/components/rod-and-reel/BoatSection";
import Species from "@/components/rod-and-reel/Species";
import Pricing from "@/components/rod-and-reel/Pricing";
import RodReelHighlights from "@/components/rod-and-reel/RodReelHighlights";
import RodReelFAQ from "@/components/rod-and-reel/RodReelFAQ";
import FishingBookingCTA from "@/components/rod-and-reel/FishingBookingCTA";
import FloatingBookButton from "@/components/FloatingBookButton";
import ReviewsSection from "@/components/ReviewsSection";

export const metadata = {
  title: "New Orleans Fishing Charters | Hooked on Tails",
  description:
    "Fish Hopedale near New Orleans with Captain John. Inshore charters are $300 per person, $900 minimum, for about 5 hours. Gear and fish cleaning included.",
  alternates: {
    canonical: "/rod-and-reel",
  },
  openGraph: {
    title: "New Orleans Fishing Charters | Hooked on Tails",
    description:
      "Inshore fishing around Hopedale and Lake Borgne: $300 per person, 3–5 anglers, about 5 hours. Gear and fish cleaning included. Seasonal offshore trips also available.",
    url: "https://hookedontailsbowfishing.com/rod-and-reel",
  },
};

export default function RodAndReelPage() {
  return (
    <>
      <RodReelServiceSchema />
      <RodReelFAQSchema />
      <BreadcrumbSchema items={[{ name: "Fishing Charters", url: "https://hookedontailsbowfishing.com/rod-and-reel" }]} />
      <FloatingBookButton
        tripType="inshore"
        source="rod-reel-floating-button"
        label="Book a Trip"
      />
      <main>
        <RodReelHero />
        <Pricing />
        <TripDetails />
        <Experience />
        <BoatSection />
        <Species />
        <RodReelHighlights />
        <ReviewsSection />
        <RodReelFAQ />
        <FishingBookingCTA />
      </main>
    </>
  );
}
