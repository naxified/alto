import { Hero } from "@/components/modules/Home/Hero";
import { RangeStory } from "@/components/modules/Home/RangeStory";
import { Marquee } from "@/components/modules/Home/Marquee";
import { WhyAltitude } from "@/components/modules/Home/WhyAltitude";

export default function HomePage() {
  return (
    <div className="y">
      <Hero />
      <RangeStory />
      <Marquee />
      <WhyAltitude />
    </div>
  );
}
