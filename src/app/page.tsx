import Image from "next/image";
import TopEventsNew from "@/app/components/TopEventsNew";
import CardCarousel from "@/app/components/CardCarousel";
import ShowGrid from "@/app/components/ShowGrid";
import InfiniteCarousel from "@/app/components/InfiniteCarousel";
import WhyDiggaSection from "@/app/components/WhyDiggaSection";
import TestimonialsSection from "@/app/components/TestimonialsSection";
import Footer from "@/app/components/layout/Footer";
import HeroCarousel from "./components/HeroCarousel";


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
