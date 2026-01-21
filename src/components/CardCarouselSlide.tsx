"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { CarouselItem } from "@/types";
import Button from "./ui/Button";

interface SlideProps {
  data: CarouselItem[];
  dataIndex: number;
  isCenterSlide: boolean;
  swipeTo: (index: number) => void;
  slideIndex: number;
}

export const Slide: React.FC<SlideProps> = React.memo(function Slide({
  data,
  dataIndex,
  isCenterSlide,
  swipeTo,
  slideIndex,
}) {
  const item = data[dataIndex];
  const videoRef = useRef<HTMLVideoElement | null>(null);

  /* -------------------- Video Control -------------------- */
  useEffect(() => {
    if (item.type !== "video") return;

    const video = videoRef.current;
    if (!video) return;

    if (isCenterSlide) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isCenterSlide, item.type]);

  /* -------------------- Keyboard Support -------------------- */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isCenterSlide) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      swipeTo(slideIndex);
    }
  };

  return (
    <div
      className={`ui-card ${isCenterSlide ? "is-center" : ""}`}
      role="group"
      aria-roledescription="slide"
      aria-current={isCenterSlide}
      tabIndex={isCenterSlide ? -1 : 0}
      onClick={() => {
        if (!isCenterSlide) swipeTo(slideIndex);
      }}
      onKeyDown={handleKeyDown}
      aria-label={`${item.name}${isCenterSlide ? ", active slide" : ""}`}
    >
      <div className="flex items-start justify-start">
        {item.type === "video" ? (
          isCenterSlide ? (
            <video
              ref={videoRef}
              src={item.video}
              muted
              loop
              playsInline
              preload="metadata"
              className="media"
              aria-label={`${item.name} preview video`}
            />
          ) : (
            <Image
              src={item.image}
              alt=""
              aria-hidden="true"
              width={300}
              height={200}
              className="media object-cover"
            />
          )
        ) : (
          <Image
            src={item.image}
            alt={item.name}
            width={300}
            height={200}
            className="media object-cover"
          />
        )}
      </div>

      {isCenterSlide && (
        <div className="card-footer">
          <h3 className="text-[32px] font-medium leading-[150%]">
            {item.name}
          </h3>

          <Button
            variant="outlined"
            className="border-white text-white hover:bg-white"
            aria-label={`View more about ${item.name}`}
          >
            View more
          </Button>
        </div>
      )}
    </div>
  );
});
