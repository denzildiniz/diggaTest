import Image from "next/image";
import React from "react";
import Button from "../ui/Button";

const WhyDiggaSection: React.FC = () => {
  return (
    <section className="w-full bg-black">
      {/* Outer container */}
      <div className="mx-auto max-w-[1240px] px-[20px] py-20 pb-1">
        {/* Flex wrapper */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
          
          {/* LEFT CONTENT */}
          <div className="w-full max-w-[650px] text-white">
            <h2 className="text-3xl md:text-4xl !leading-[150%] font-semibold mb-3">
              Why Digga
            </h2>

            <p className="text-base leading-[150%] font-normal text-white/80 leading-relaxed mb-2">
              Digga is built for Sweden’s thriving live culture. Millions attend
              concerts, theatre, and festivals every year, but finding events
              can be frustrating when information is scattered across different
              sites and platforms.
            </p>

            <p className="text-base leading-[150%] font-normal text-white/80 leading-relaxed">
              We bring everything together in one place—the country’s largest
              collection of events—paired with smart filters and a seamless
              experience. Because culture matters: it connects people,
              inspires us, and strengthens society.
            </p>

            <Button variant="filled" className="mt-9 text-white text-sm px-5 py-2">
              Learn More
            </Button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full md:w-auto flex justify-center md:justify-end">
            <div className="relative w-[367px] h-[367px]">
              <Image
                src="/assets/whyDigga.svg" 
                alt="Why Digga"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyDiggaSection;
