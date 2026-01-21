"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { SlideProps } from "@/types";
import Button from "./ui/Button";

export default function SlideCard({
  slide,
  width,
  height,
  isActive,
}: SlideProps) {
  const [liked, setLiked] = useState(false);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden shadow-xl select-text ${
        !isActive
          ? "after:absolute after:inset-0 after:bg-black/40 after:content-['']"
          : ""
      }`}
      style={{ width, height }}
      role="group"
      aria-label={slide.title}
    >
      {/* Background */}
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        className="object-cover"
        priority={isActive}
      />

      {isActive && (
        <>
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
            aria-hidden="true"
          />

          {/* Like */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
            className="absolute top-4 right-4 bg-black/60 p-2 rounded-full cursor-pointer hover:bg-black/80 transition-colors duration-200"
            aria-pressed={liked}
            aria-label={liked ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart
              size={20}
              aria-hidden="true"
              className={
                liked
                  ? "fill-[var(--color-primary)] text-[var(--color-primary)]"
                  : "text-[var(--color-primary)]"
              }
            />
          </button>

          {/* Content */}
          <div className="absolute bottom-5 left-6 right-5 text-white">
            <h3 className="text-4xl sm:text-2xl leading-[150%] font-bold mb-2">
              {slide.title}
            </h3>

            <div className="text-base leading-[150%] text-white font-normal mb-1 flex justify-start items-center gap-2">
              <Image
                src="/assets/alarm.svg"
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
              />
              <span>{slide.date}</span>
            </div>

            <div className="text-base leading-[150%] text-white font-normal mb-4 flex justify-start items-center gap-2">
              <Image
                src="/assets/location_on.svg"
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
              />
              <span>{slide.location}</span>
            </div>

            <Button
              variant="filled"
              className="py-2 px-16 font-medium text-base leading-[150%] text-white"
              aria-label={`Book tickets for ${slide.title}`}
            >
              Book Now
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
