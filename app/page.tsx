import Hero from "@/sections/Hero";
import TrustBar from "@/sections/TrustBar";
import About from "@/sections/About";
import RoomsSection from "@/sections/RoomsSection";
import Experiences from "@/sections/Experiences";
import DiningSection from "@/sections/DiningSection";
import ConferencesSection from "@/sections/ConferencesSection";
import Gallery from "@/sections/Gallery";
import BookingSection from "@/sections/BookingSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <RoomsSection />
      <Experiences />
      <DiningSection />
      <ConferencesSection />
      <Gallery />
      <BookingSection />
    </>
  );
}
