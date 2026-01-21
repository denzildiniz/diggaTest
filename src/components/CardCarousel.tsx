"use client";

import React, { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { Slide } from "./CardCarouselSlide";
import { CarouselData as data } from "@/constants/data";
import "@/styles/carousel.css";
import Title from "./ui/Title";

// ── Dynamic imports to avoid SSR issues ──
const StackedCarousel = dynamic(
  () =>
    import("react-stacked-center-carousel").then((mod) => mod.StackedCarousel),
  { ssr: false },
);

const ResponsiveContainer = dynamic(
  () =>
    import("react-stacked-center-carousel").then(
      (mod) => mod.ResponsiveContainer,
    ),
  { ssr: false },
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const StackedCarouselFixed =
  StackedCarousel as React.ForwardRefExoticComponent<any>;

export default function CardCarousel() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const carouselRef = useRef<any>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // ── Responsive check ──
  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);

    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // ── Keyboard navigation support ──
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!carouselRef.current) return;

    if (e.key === "ArrowLeft") {
      carouselRef.current.goBack();
    }
    if (e.key === "ArrowRight") {
      carouselRef.current.goNext();
    }
  };

  return (
    <section className="carousel-section" aria-labelledby="carousel-title">
      <div
        className="carousel-container"
        role="region"
        aria-roledescription="carousel"
        aria-label="Browse categories carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* Header with title + navigation buttons */}
        <div className="carousel-header">
          <Title
            title="Browse Our Categories"
            className="font-medium tracking-normal mb-0"
            id="carousel-title"
          />

          <div className="nav-btns">
            <button
              onClick={() => carouselRef.current?.goBack()}
              aria-label="Previous slide"
              type="button"
            >
              <Image
                src="/assets/arrow_left.svg"
                alt=""
                width={40}
                height={40}
                className="rotate-180"
              />
            </button>

            <button
              onClick={() => carouselRef.current?.goNext()}
              aria-label="Next slide"
              type="button"
            >
              <Image
                src="/assets/arrow_left.svg"
                alt=""
                width={40}
                height={40}
              />
            </button>
          </div>
        </div>

        {/* Screen reader only announcement */}
        <p className="sr-only" aria-live="polite">
          Use left and right arrow keys to navigate the carousel.
        </p>

        {/* Main carousel */}
        <ResponsiveContainer
          carouselRef={carouselRef}
          render={(width, ref) => (
            <StackedCarouselFixed
              ref={ref}
              slideComponent={Slide}
              slideWidth={420}
              carouselWidth={width}
              data={data}
              maxVisibleSlide={isMobile ? 3 : 5}
              customScales={isMobile ? [1, 0.9, 0.8] : [1, 0.92, 0.85, 0.78]}
              transitionTime={550}
              useGrabCursor
            />
          )}
        />
      </div>
    </section>
  );
}
