import SmoothScroll from "@/components/SmoothScroll";
import LoaderGate from "@/components/LoaderGate";
import GradientBackdrop from "@/components/GradientBackdrop";
import Nav from "@/components/Nav";
import ScrollCakeHero from "@/components/ScrollCakeHero";
import MenuSection from "@/components/MenuSection";
import Marquee from "@/components/Marquee";
import MethodSection from "@/components/MethodSection";
import HowSection from "@/components/HowSection";
import StorySection from "@/components/StorySection";
import LeftOutSection from "@/components/LeftOutSection";
import CelebrationsSection from "@/components/CelebrationsSection";
import LocationsSection from "@/components/LocationsSection";
import FaqSection from "@/components/FaqSection";
import NewsletterFooter from "@/components/NewsletterFooter";

export default function Home() {
  return (
    <main id="top" className="relative">
      <SmoothScroll />
      <GradientBackdrop />
      <LoaderGate />
      <Nav />
      <ScrollCakeHero />
      <MenuSection />
      <Marquee />
      <MethodSection />
      <HowSection />
      <StorySection />
      <LeftOutSection />
      <CelebrationsSection />
      <LocationsSection />
      <FaqSection />
      <NewsletterFooter />
    </main>
  );
}
