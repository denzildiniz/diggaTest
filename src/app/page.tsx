import Image from "next/image";
import TopEventsNew from "@/app/components/TopEventsNew";
import CardCarousel from "@/app/components/CardCarousel";
import ShowGrid from "@/app/components/ShowGrid";
import InfiniteCarousel from "@/app/components/InfiniteCarousel";
import WhyDiggaSection from "@/app/components/WhyDiggaSection";
import TestimonialsSection from "@/app/components/TestimonialsSection";
import Footer from "@/app/components/layout/Footer";
// import VShapeSlider, { StackedSlider } from "./components/HeroSlider/HeroCarousel";

const dummySlides = [
  {
    id: 1,
    title: "Björn Gustafsson Live!",
    description: "Sat 13th Sep, at 19:30–21:30\nMoriska Paviljongen, Norra Parkgatan 2, Malmö",
    imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop&auto=format&quality=85",
    ctaText: "Book Now",
    ctaLink: "https://example.com/tickets/bjorn",
  },
  {
    id: 2,
    title: "Comedy Night Special",
    description: "Fri 19th Sep, at 20:00–22:00\nTeatern, Stockholm",
    imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=850&h=550&fit=crop&crop=entropy&auto=format&quality=85",
    ctaText: "Get Tickets",
    ctaLink: "https://example.com/tickets/comedy",
  },
  {
    id: 3,
    title: "Stand-up & Laughs",
    description: "Thu 25th Sep, at 19:00–21:30\nKulturhuset, Göteborg",
    imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700&h=650&fit=crop&crop=face&auto=format&quality=85",
    ctaText: "Reserve Spot",
    ctaLink: "https://example.com/tickets/standup",
  },
  {
    id: 4,
    title: "Evening of Humor",
    description: "Sat 27th Sep, at 20:30–22:30\nScala, Uppsala",
    imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900&h=500&fit=crop&auto=format&quality=85&fm=jpg",
    ctaText: "Book Now",
    ctaLink: "https://example.com/tickets/humor",
  },
  {
    id: 5,
    title: "Live Comedy Showcase",
    description: "Wed 1st Oct, at 19:45–21:45\nNalen, Stockholm",
    imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=750&h=620&fit=crop&crop=top&auto=format&quality=85",
    ctaText: "Get Tickets",
    ctaLink: "https://example.com/tickets/showcase",
  },
];


export default function Home() {
  return (
   <main className="flex min-h-screen w-full flex-col ">
   {/* <VShapeSlider slides={dummySlides} /> */}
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
