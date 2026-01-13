"use client";

import React, { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { Slide } from "./Slide";
import { CarouselData as data } from "@/app/constants/data";
import "@/app/styles/carousel.css";

// Dynamically import carousel to avoid SSR issues
const StackedCarousel = dynamic(
  () =>
    import("react-stacked-center-carousel").then(
      (mod) => mod.StackedCarousel
    ),
  { ssr: false }
);

const ResponsiveContainer = dynamic(
  () =>
    import("react-stacked-center-carousel").then(
      (mod) => mod.ResponsiveContainer
    ),
  { ssr: false }
);

export default function CardCarousel() {
  const ref = useRef<any>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);

    check();
    window.addEventListener("resize", check);

    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section className="carousel-section">
      <div className="carousel-container">
        {/* Header */}
        <div className="carousel-header">
          <h2>Browse Our Categories</h2>

          <div className="nav-btns">
            <button onClick={() => ref.current?.goBack()}>
              <Image
                src="/assets/arrow_left.svg"
                alt="Scroll left"
                width={40}
                height={40}
                className="rotate-180"
              />
            </button>

            <button onClick={() => ref.current?.goNext()}>
              <Image
                src="/assets/arrow_left.svg"
                alt="Scroll right"
                width={40}
                height={40}
              />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <ResponsiveContainer
          carouselRef={ref}
          render={(width, carouselRef) => (
            <StackedCarousel
              ref={carouselRef}
              slideComponent={Slide}
              slideWidth={420}
              carouselWidth={width}
              data={data}
              maxVisibleSlide={isMobile ? 3 : 5}
              customScales={
                isMobile
                  ? [1, 0.9, 0.8]
                  : [1, 0.92, 0.85, 0.78]
              }
              transitionTime={550}
              useGrabCursor
            />
          )}
        />
      </div>
    </section>
  );
}
