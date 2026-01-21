import Image from "next/image";
import { testimonials } from "@/constants/data";
import { TestimonialType } from "@/types";
import React from "react";
import Title from "./ui/Title";

const TestimonialsSection: React.FC = () => {
  return (
    <section className="w-full bg-black" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-[1240px] px-[20px] py-20">
        <Title title="Testimonials" className="mb-10" />

        {/* Screen-reader heading anchor */}
        <h2 id="testimonials-title" className="sr-only">
          Testimonials
        </h2>

        <div className="flex flex-col gap-[40px] md:flex-row" role="list">
          {testimonials.map((item: TestimonialType) => (
            <article
              key={item.id}
              role="listitem"
              className="relative w-full rounded-xl bg-[#141414] p-[1px] md:max-w-[580px]"
              aria-label={`Testimonial from ${item.name}`}
            >
              {/* Gradient border */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-gradient-to-b from-[rgba(58,58,58,0.5)] via-[rgba(31,31,31,0.2)] to-[rgba(58,58,58,0.5)] [mask-image:linear-gradient(to_right,black_0%,black_92%,transparent_100%)]"
              />

              {/* Card content */}
              <div className="relative flex h-full flex-col rounded-xl bg-[#141414] px-[20px] py-[34px]">
                {/* Stars */}
                <div
                  className="mb-2 flex gap-[5px]"
                  aria-label={`${item.stars} out of 5 stars`}
                >
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <Image
                      key={i}
                      src="/assets/star.svg"
                      alt=""
                      role="presentation"
                      width={20}
                      height={20}
                    />
                  ))}
                </div>

                {/* Text */}
                <blockquote className="mb-5 min-h-0 text-base font-normal leading-[150%] text-white/80">
                  {item.text}
                </blockquote>

                {/* Author — always at bottom */}
                <div className="mt-auto flex items-center gap-3">
                  <div className="relative h-[54px] w-[54px] overflow-hidden rounded-full">
                    <Image
                      src={item.image}
                      alt={`Photo of ${item.name}`}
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
