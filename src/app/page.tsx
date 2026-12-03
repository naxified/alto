import { Hero } from "@/components/modules/Home/Hero";
import { RangeStory } from "@/components/modules/Home/RangeStory";
import { Marquee } from "@/components/modules/Home/Marquee";
import { WhyAltitude } from "@/components/modules/Home/WhyAltitude";
import { FarmToCup } from "@/components/modules/Home/FarmToCup";
import { Membership } from "@/components/modules/Home/Membership";
import { MemberReviews } from "@/components/modules/Home/MemberReviews";
import { Journal } from "@/components/modules/Home/Journal";
import { Newsletter } from "@/components/modules/Home/Newsletter";

export default function HomePage() {
  return (
    <div className="y">
      <Hero />
      <RangeStory />
      <Marquee />
      <WhyAltitude />
      <FarmToCup />
      <Membership />
      <MemberReviews />
      <Journal />
      <Newsletter />
    </div>
  );
}
