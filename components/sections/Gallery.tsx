"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/images/gallery/1.webp",
  "/images/gallery/7.webp",
  "/images/gallery/5.webp",
  "/images/gallery/8.webp",
];

export default function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    dragFree: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="gallery" className="bg-white py-24 md:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-md md:max-w-3xl md:px-10 lg:max-w-6xl lg:px-16">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="heading-font text-center text-4xl text-[#1A3B69] md:text-5xl"
        >
          Our Moments
        </motion.h2>

        <div className="mt-10 flex justify-center gap-2">
          {images.map((_, index) => (
            <motion.div
              key={index}
              animate={{
                width: selectedIndex === index ? 34 : 8,
                backgroundColor:
                  selectedIndex === index ? "#778FB2" : "#D7DEEA",
              }}
              transition={{ duration: 0.3 }}
              className="h-2 rounded-full"
            />
          ))}
        </div>

        <div ref={emblaRef} className="mt-12 overflow-hidden">
          <div className="flex">
            {images.map((image, index) => (
              <div
                key={index}
                className="min-w-[92%] px-2 md:min-w-[48%] lg:min-w-[33%]"
              >
                <motion.div
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-[40px] bg-white shadow-[0_18px_45px_rgba(26,59,105,0.14)]"
                >
                  <div
                    className="overflow-hidden rounded-[40px] will-change-transform"
                    style={{
                      transform: "translateZ(0)",
                      WebkitMaskImage: "-webkit-radial-gradient(white, black)",
                    }}
                  >
                    <Image
                      src={image}
                      alt={`Photo ${index + 1}`}
                      width={900}
                      height={1200}
                      priority={index === 0}
                      draggable={false}
                      className="aspect-[4/5] w-full select-none object-cover"
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {images.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              animate={{
                width: selectedIndex === index ? 26 : 8,
                backgroundColor:
                  selectedIndex === index ? "#778FB2" : "#D7DEEA",
              }}
              transition={{ duration: 0.25 }}
              className="h-2 rounded-full"
              aria-label={`Go to photo ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
