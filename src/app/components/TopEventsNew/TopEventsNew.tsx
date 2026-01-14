"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Heart, Tag } from "lucide-react";
import { eventsCardData } from "@/app/constants/data";
import Badge from "../ui/Badge";
import { BadgeVariant } from "@/app/types";
import Button from "../ui/Button";

const TAG_TO_VARIANT: Record<string, BadgeVariant> = {
  Concert: "concert",
  Show: "show",
  Club: "club",
  Dance: "dance",
};

export default function TopEventsNew() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCardHover = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const container = scrollRef.current;
    if (!container) return;

    setTimeout(() => {
      const cardRect = card.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      const expandedWidth = 500;
      const normalWidth = 285;
      const growth = expandedWidth - normalWidth;

      const spaceRight = containerRect.right - cardRect.right;

      if (spaceRight < growth) {
        const scrollAmount = growth - spaceRight + 24;
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 200);
  };

  return (
    <section className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-8">Top Events Near You</h2>

        <div
          ref={scrollRef}
          className="flex gap-6 pb-4 overflow-x-auto overflow-y-visible no-scrollbar scroll-smooth overscroll-x-contain"
        >
          {eventsCardData.map(event => (
            <div
              key={event.id}
              tabIndex={0}
              onMouseEnter={handleCardHover}
              className="relative min-w-[285px] h-[460px] transition-all duration-300 hover:z-30 focus:outline-none"
            >
              {/* CARD CONTAINER */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden z-10 group transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] w-[285px] hover:w-[500px] hover:z-30 origin-left">
                {/* IMAGE */}
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 285px, 500px"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />

                {/* IMAGE GRADIENT */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black via-black/70 to-transparent" />
                </div>

                {/* LIKE BUTTON */}
                <button
                  onClick={e => {
                    e.stopPropagation();
                    toggleLike(event.id);
                  }}
                  className="absolute top-4 right-4 p-2 z-20 text-[var(--color-primary)] transition-transform hover:scale-110"
                  aria-label="Add to favorites"
                >
                  <Heart
                    size={20}
                    className={
                      likedMap[event.id]
                        ? "fill-[var(--color-primary)] text-[var(--color-primary)]"
                        : "text-[var(--color-primary)]"
                    }
                  />
                </button>

                {/* BADGE */}
                <Badge
                  label={event.tag}
                  variant={TAG_TO_VARIANT[event.tag] ?? "dance"}
                  className="absolute top-4 left-4 z-20 transform translate-y-[calc(460px-48px)] group-hover:translate-y-0 transition-transform duration-[1100ms] delay-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />

                {/* CONTENT WRAPPER */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-4 translate-y-[180px] group-hover:translate-y-0 transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] bg-transparent group-hover:bg-gradient-to-t group-hover:from-[#1a1a1a] group-hover:from-[0%] group-hover:via-[#1a1a1a] group-hover:via-[80%] group-hover:to-transparent group-hover:to-[100%]">
                  <h3 className="text-2xl leading-[150%] font-medium mb-1">
                    {event.title}
                  </h3>

                  <div className="text-sm text-gray-300 space-y-1 mb-1">
                    <div className="flex items-center gap-2">
                      <Image src="/assets/alarm.svg" alt="Alarm" width={16} height={16} />
                      <span className="text-base leading-[150%] font-normal text-white/70">
                        {event.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Image src="/assets/location_on.svg" alt="Location" width={16} height={16} />
                      <span className="text-base leading-[150%] font-normal text-white/70 block">
                        <span className="group-hover:hidden">
                          {event.location.split(" ")[0]}...
                        </span>
                        <span className="hidden group-hover:inline">
                          {event.location}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="pointer-events-none h-[202px] group-hover:h-auto opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-700 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    <p className="text-base text-white/70 mb-4">
                      {event.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <Tag size={20} />
                        {event.price}
                      </span>

                      <Button variant="filled" className="px-20 text-white">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}