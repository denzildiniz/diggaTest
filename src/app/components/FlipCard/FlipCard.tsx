"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FlipCardType } from "@/app/types";
import Button from "../ui/Button";

interface FlipCardProps extends Omit<FlipCardType, "id" | "type"> {}

const FlipCard: React.FC<FlipCardProps> = ({
  image,
  title,
  titleBreak,
  backTitle,
  venue,
  date,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="group perspective w-full h-[360px]">
      <motion.div
        className="relative w-full h-full rounded-lg"
        initial={false}
        whileHover={{ rotateY: 180 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* FRONT */}
        <div className="absolute inset-0 backface-hidden overflow-hidden rounded-xl">
          {/* Skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-white/10" />
          )}

          {image && (
            <Image
              src={image}
              alt={title || ""}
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
        <div className="absolute inset-0 rotate-y-180 backface-hidden rounded-xl bg-[#1E3A8A] p-6 text-white flex flex-col">
          <h3 className="my-4 text-4xl font-normal leading-[150%]">{backTitle}</h3>

          <div className="mb-3 flex items-center gap-2 opacity-80">
            <Image src="/assets/alarm.svg" alt="Alarm" width={20} height={20} />
            <span className="font-extralight text-xl tracking-wide">{date}</span>
          </div>

          <div className="mb-6 flex items-center gap-2 opacity-80">
            <Image src="/assets/location_on.svg" alt="Location" width={20} height={20} />
            <span className="font-extralight text-xl tracking-wide">{venue}</span>
          </div>

          <Button
            variant="filled"
            className="mt-auto self-end text-white px-6 py-2 text-sm font-medium"
          >
            Book now
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default FlipCard;
