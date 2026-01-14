"use client";

import React from "react";
import Image from "next/image";
import { organizers } from "@/app/constants/data";
import { OrganizerType } from "@/app/types";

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
      `}</style>

      <section className="pb-0  overflow-hidden">
        <div className="max-w-[1440px] mx-auto bg-[var(--color-light)]">
          <div className="max-w-[1240px] mx-auto px-[20px] mt-5 pb-7">
            <h2 className="text-4xl font-semibold leading-[150%] text-black mb-3 text-left">
              Organizers on Digga
            </h2>

            <div className="relative">
              <div className="flex items-center overflow-hidden h-[120px]">
                <div className="flex carousel-track">
                  {[...organizers, ...organizers].map(
                    (org: OrganizerType, index: number) => (
                      <div
                        key={`${org.id}-${index}`}
                        className="flex-shrink-0 flex items-center justify-center px-10 py-0"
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
                    )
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
