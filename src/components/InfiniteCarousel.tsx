"use client";

import React from "react";
import Image from "next/image";
import { organizers } from "@/constants/data";
import { OrganizerType } from "@/types";
import Title from "./ui/Title";

const InfiniteCarousel: React.FC = () => {
  return (
    <>
      <style jsx global>{`
        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .carousel-track {
          animation: scrollLeft 12s linear infinite;
        }

        /* Respect reduced motion preference */
        @media (prefers-reduced-motion: reduce) {
          .carousel-track {
            animation: none;
          }
        }
      `}</style>

      <section
        className="pb-0 overflow-hidden"
        aria-labelledby="organizers-title"
      >
        <div className="max-w-[1440px] mx-auto bg-[var(--color-light)] pt-2">
          <div className="max-w-[1240px] mx-auto px-[20px] mt-4 pb-7">
            <Title title="Organizers on Digga" className="text-black mb-3" />

            {/* Screen-reader only heading context */}
            <h2 id="organizers-title" className="sr-only">
              Event organizers carousel
            </h2>

            <div className="relative">
              <div
                className="flex items-center overflow-hidden h-[120px]"
                role="region"
                aria-label="Scrolling list of event organizers"
              >
                <div
                  className="flex carousel-track"
                  role="list"
                  aria-live="off"
                >
                  {[...organizers, ...organizers].map(
                    (org: OrganizerType, index: number) => (
                      <div
                        key={`${org.id}-${index}`}
                        className="flex-shrink-0 flex items-center justify-center px-10 py-0"
                        role="listitem"
                        aria-label={org.name}
                      >
                        <Image
                          src={org.logo}
                          alt={org.name}
                          width={org.width}
                          height={org.height}
                          className="object-contain filter hover:grayscale-0 transition-all duration-300"
                          unoptimized
                        />
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InfiniteCarousel;
