import Image from "next/image";
import { testimonials } from "@/app/constants/data";
import { TestimonialType } from "@/app/types";
import React from "react";

const TestimonialsSection: React.FC = () => {
  return (
    <section className="w-full bg-black">
      <div className="mx-auto max-w-[1240px] px-[20px] py-20">
        <h2 className="mb-10 text-2xl font-semibold text-white md:text-4xl">
          Testimonials
        </h2>

        <div className="flex flex-col gap-[40px] md:flex-row">
          {testimonials.map((item: TestimonialType) => (
            <div
              key={item.id}
              className="relative w-full rounded-xl bg-[#141414] p-[1px] md:max-w-[580px]"
            >
              {/* Gradient border */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-[rgba(58,58,58,0.5)] via-[rgba(31,31,31,0.2)] to-[rgba(58,58,58,0.5)] [mask-image:linear-gradient(to_right,black_0%,black_92%,transparent_100%)]" />

              {/* Card content */}
              <div className="relative flex h-full flex-col rounded-xl bg-[#141414] px-[20px] py-[34px]">
                {/* Stars */}
                <div className="mb-2 flex gap-[5px]">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <Image
                      key={i}
                      src="/assets/star.svg"
                      alt="Star"
                      width={20}
                      height={20}
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="mb-5 min-h-0 text-base font-normal leading-[150%] text-white/80">
                  {item.text}
                </p>

                {/* Author — always at bottom */}
                <div className="mt-auto flex items-center gap-3">
                  <div className="relative h-[54px] w-[54px] overflow-hidden rounded-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <p className="text-xl font-medium leading-[140%] text-white">
                      {item.name}
                    </p>
                    <p className="text-base font-normal leading-[150%] text-[var(--color-muted)]">
                      {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
