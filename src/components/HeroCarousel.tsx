"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import SlideCard from "./HeroCarouselSlide";
import useMediaQuery from "@/hooks/useMediaQuery";
import { slidesData } from "@/constants/data";
import { SlideTransform } from "@/types";

const BASE_WIDTH = 630;
const BASE_HEIGHT = 434;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const isBelow650 = useMediaQuery("(max-width: 650px)");
  const isBelow830 = useMediaQuery("(max-width: 830px)");
  const isBelow1131 = useMediaQuery("(max-width: 1131px)");

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + slidesData.length) % slidesData.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slidesData.length);
  };

  const getSlideProperties = (index: number): SlideTransform => {
    /* ---------------- MOBILE MODE < 650 ---------------- */
    if (isBelow650) {
      if (index !== activeIndex) return { hidden: true };

      return {
        x: 0,
        y: 0,
        zIndex: 10,
        skewY: 0,
        width: "100%",
        height: 480,
      };
    }

    /* ---------------- DESKTOP / TABLET ---------------- */
    const total = slidesData.length;
    let offset = (index - activeIndex + total) % total;
    if (offset > total / 2) offset -= total;

    if (offset !== 0 && isBelow830) return { hidden: true };

    let spacing = 140;
    if (isBelow1131) spacing = 90;
    if (isBelow830) spacing = 50;

    const x = offset * spacing;
    const y = Math.abs(offset) * 10;
    const zIndex = 10 - Math.abs(offset);

    let skewY = 0;
    if (offset === -2) skewY = -4;
    else if (offset === -1) skewY = -2;
    else if (offset === 1) skewY = 2;
    else if (offset === 2) skewY = 4;

    let width = BASE_WIDTH;
    let height = BASE_HEIGHT;

    if (Math.abs(offset) === 1) {
      width = 600;
      height = 413;
    } else if (Math.abs(offset) === 2) {
      width = 570;
      height = 392;
    }

    return { x, y, zIndex, skewY, width, height };
  };

  return (
    <div className="pt-14">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured content carousel"
        className={`relative mx-auto overflow-hidden flex items-center justify-center ${
          isBelow650 ? "w-full px-0 h-[500px]" : "max-w-[1240px] px-5 h-[520px]"
        }`}
      >
        {slidesData.map((slide, idx) => {
          const props = getSlideProperties(idx);
          if (props.hidden) return null;

          const isActive = idx === activeIndex;

          /* -------- SCALE LOGIC (desktop only) -------- */
          const scaleX =
            !isBelow650 && typeof props.width === "number"
              ? props.width / BASE_WIDTH
              : 1;

          const scaleY =
            !isBelow650 && typeof props.height === "number"
              ? props.height / BASE_HEIGHT
              : 1;

          return (
            <motion.div
              key={slide.id}
              animate={{
                x: props.x,
                y: props.y,
                zIndex: props.zIndex,
                skewY: props.skewY,
                scaleX,
                scaleY,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 22,
                mass: 0.9,
              }}
              className={`absolute top-0 left-1/2 -translate-x-1/2 transform-gpu will-change-transform ${
                isActive ? "cursor-default" : "cursor-pointer"
              }`}
              style={{
                width: isBelow650 ? "100%" : BASE_WIDTH,
                height: isBelow650 ? props.height : BASE_HEIGHT,
                boxShadow: isActive
                  ? "4px 7px 20px 16px rgba(0, 0, 0, 0.24)"
                  : "none",
              }}
              onClick={() => !isActive && setActiveIndex(idx)}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${idx + 1} of ${slidesData.length}`}
              aria-current={isActive ? "true" : undefined}
            >
              <SlideCard
                slide={slide}
                width={isBelow650 ? "100%" : BASE_WIDTH}
                height={isBelow650 ? (props.height as number) : BASE_HEIGHT}
                isActive={isActive}
              />
            </motion.div>
          );
        })}

        {/* LEFT */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className={`absolute top-1/2 -translate-y-1/2 z-20 rounded-full transition bg-white/20 hover:bg-white/30 ${
            isBelow650 ? "left-2" : "left-4"
          }`}
        >
          <Image
            src="/assets/arrow_left.svg"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="rotate-180"
          />
        </button>

        {/* RIGHT */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className={`absolute top-1/2 -translate-y-1/2 z-20 rounded-full transition bg-white/20 hover:bg-white/30 ${
            isBelow650 ? "right-2" : "right-4"
          }`}
        >
          <Image
            src="/assets/arrow_left.svg"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
          />
        </button>
      </div>
    </div>
  );
}
