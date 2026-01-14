"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { SlideProps } from "@/app/types";
import Button from "../ui/Button";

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
    >
      {/* Background */}
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        className="object-cover"
      />

      {isActive && (
        <>
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Like */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
            className="absolute top-4 right-4 bg-black/60 p-2 rounded-full cursor-pointer"
          >
            <Heart
              size={20}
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
                alt="Alarm"
                width={16}
                height={16}
              />{" "}
              {slide.date}
            </div>
            <div className="text-base leading-[150%] text-white font-normal mb-4 flex justify-start items-center gap-2">
              <Image
                src="/assets/location_on.svg"
                alt="Location"
                width={16}
                height={16}
              />{" "}
              {slide.location}
            </div>
            <Button
              variant="filled"
              className="py-2 px-16 font-medium text-base leading-[150%] text-white"
            >
              Book Now
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
