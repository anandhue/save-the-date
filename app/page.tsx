import Hero from "@/components/sections/Hero";
import Invitation from "@/components/sections/Invitation";
import Countdown from "@/components/sections/Countdown";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Invitation />
      <Countdown />
    </main>
  );
}
