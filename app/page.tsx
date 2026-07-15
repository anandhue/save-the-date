import Hero from "@/components/sections/Hero";
import Countdown from "@/components/sections/Countdown";
import Programme from "@/components/sections/Programme";
import Story from "@/components/sections/Story";
import Gallery from "@/components/sections/Gallery";
import RSVP from "@/components/sections/RSVP";
import Footer from "@/components/layout/Footer";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FCFBF8] text-[#2E2A2A]">

      <Hero />

      <MusicPlayer />

      <Countdown />

      <Programme />

      {/* Our Story */}
      <Story />

      <Gallery />

      <RSVP />

      <Footer />

    </main>
  );
}
