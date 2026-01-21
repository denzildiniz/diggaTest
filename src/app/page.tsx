import Image from "next/image";
import TopEventsNew from "@/components/TopEventsNew";
import CardCarousel from "@/components/CardCarousel";
import ShowGrid from "@/components/ShowGrid";
import InfiniteCarousel from "@/components/InfiniteCarousel";
import WhyDiggaSection from "@/components/WhyDiggaSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/layout/Footer";
import HeroCarousel from "@/components/HeroCarousel";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col ">
      <HeroCarousel />
      <TopEventsNew />
      <CardCarousel />
      <ShowGrid />
      <InfiniteCarousel />
      <WhyDiggaSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
