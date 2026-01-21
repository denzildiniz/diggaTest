"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FlipCardType } from "@/types";
import Button from "./ui/Button";

type FlipCardProps = Omit<FlipCardType, "id" | "type">;

const FlipCard: React.FC<FlipCardProps> = ({
  image,
  title,
  titleBreak,
  backTitle,
  venue,
  date,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const handleToggleFlip = () => setFlipped((prev) => !prev);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggleFlip();
    }
  };

  return (
    <div
      className="w-full h-[360px]"
      style={{ perspective: "1000px" }}
      role="group"
      aria-roledescription="flip card"
      aria-label={title ? `Event card: ${title}` : "Event card"}
    >
      <motion.div
        className="relative w-full h-full rounded-lg"
        animate={{ rotateY: flipped ? 180 : 0 }}
        whileHover={{ rotateY: 180 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        onClick={handleToggleFlip}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-pressed={flipped}
        aria-label={
          flipped ? "Show front of card" : "Show more details for this event"
        }
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 overflow-hidden rounded-xl"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          aria-hidden={flipped}
        >
          {!imageLoaded && (
            <div
              className="absolute inset-0 animate-pulse bg-white/10"
              aria-hidden="true"
            />
          )}

          {image && (
            <Image
              src={image}
              alt={title || "Event image"}
              fill
              className={`object-cover transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
            />
          )}

          <div className="absolute left-4 top-5 text-white text-xl font-medium leading-[150%]">
            {titleBreak && title ? (
              <>
                {title.split(" ")[0]} <br />
                {title.split(" ").slice(1).join(" ")}
              </>
            ) : (
              title
            )}
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 rounded-xl bg-[#1E3A8A] p-6 text-white flex flex-col"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          aria-hidden={!flipped}
        >
          <h3 className="my-4 text-4xl font-normal leading-[150%]">
            {backTitle}
          </h3>

          <div className="mb-3 flex items-center gap-2 opacity-80">
            <Image
              src="/assets/alarm.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
            />
            <span className="font-extralight text-xl tracking-wide">
              {date}
            </span>
          </div>

          <div className="mb-6 flex items-center gap-2 opacity-80">
            <Image
              src="/assets/location_on.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
            />
            <span className="font-extralight text-xl tracking-wide">
              {venue}
            </span>
          </div>

          <Button
            variant="filled"
            className="mt-auto self-end text-white px-6 py-2 text-sm font-medium"
            aria-label={`Book tickets for ${backTitle}`}
          >
            Book now
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default FlipCard;
