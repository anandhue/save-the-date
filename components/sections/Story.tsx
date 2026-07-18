"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Dancing_Script, Caveat } from "next/font/google";

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
});

function TopBranch() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <path d="M14 58 C 24 46, 30 34, 52 14" stroke="#A9B8D4" strokeWidth="1.3" />
      {[
        { x: 20, y: 50, r: -30 },
        { x: 27, y: 41, r: -15 },
        { x: 35, y: 32, r: 5 },
        { x: 42, y: 24, r: 25 },
        { x: 47, y: 18, r: 45 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.x}
          cy={leaf.y}
          rx="7"
          ry="3"
          transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
          stroke="#A9B8D4"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

function CornerFlower() {
  return (
    <svg width="90" height="90" viewBox="0 0 90 90" fill="none" aria-hidden="true">
      <path d="M45 85 C 40 65, 45 45, 55 20" stroke="#A9B8D4" strokeWidth="1.2" />
      <g stroke="#A9B8D4" strokeWidth="1">
        <ellipse cx="46" cy="60" rx="8" ry="3.5" transform="rotate(-30 46 60)" />
        <ellipse cx="60" cy="45" rx="8" ry="3.5" transform="rotate(20 60 45)" />
        <ellipse cx="50" cy="35" rx="7" ry="3" transform="rotate(-10 50 35)" />
      </g>
      <g stroke="#8FA6D0" strokeWidth="1">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="58"
            cy="16"
            rx="6"
            ry="10"
            transform={`rotate(${deg} 58 16)`}
          />
        ))}
        <circle cx="58" cy="16" r="2" fill="#8FA6D0" stroke="none" />
      </g>
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 18 C 9 12, 11 7, 10 2" stroke="#8FA6D0" strokeWidth="1.2" />
      <ellipse cx="7" cy="8" rx="4" ry="2" transform="rotate(-35 7 8)" stroke="#8FA6D0" strokeWidth="1" />
      <ellipse cx="13" cy="12" rx="4" ry="2" transform="rotate(35 13 12)" stroke="#8FA6D0" strokeWidth="1" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20 C 6 15, 2 11.5, 2 7.8 C 2 5 4.2 3 6.8 3 C 8.6 3 10.4 4 12 6 C 13.6 4 15.4 3 17.2 3 C 19.8 3 22 5 22 7.8 C 22 11.5 18 15, 12 20 Z"
        stroke="#8FA6D0"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function RingIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="15" r="6.5" stroke="#8FA6D0" strokeWidth="1.3" />
      <path
        d="M9.5 8.5 L12 3 L14.5 8.5 L12 10 Z"
        stroke="#8FA6D0"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const milestones = [
  {
    year: "2018",
    title: "We Met",
    description: "Met in our first year of college.",
    icon: <LeafIcon />,
    image: "/images/gallery/6.webp",
    rotate: -3,
  },
  {
    year: "2018 – 2019",
    title: "Became Friends",
    description: "We became friends and made countless memories.",
    icon: <HeartIcon />,
    image: "/images/gallery/3.webp",
    rotate: 2,
  },
  {
    year: "2020",
    title: "Fell in Love",
    description: "Our friendship turned into something beautiful.",
    icon: <HeartIcon />,
    image: "/images/gallery/2.webp",
    rotate: -2,
  },
  {
    year: "2026",
    title: "Getting Married",
    description: "Finally getting married and beginning our forever.",
    icon: <RingIcon />,
    image: "/images/gallery/4.webp",
    rotate: 2,
  },
];

function Polaroid({
  image,
  title,
  rotate,
  className = "",
}: {
  image: string;
  title: string;
  rotate: number;
  className?: string;
}) {
  return (
    <div
      className={`relative bg-white p-2 pb-4 shadow-sm hover:scale-105 transition-all duration-300 hover:cursor-pointer ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span
        className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 bg-[#A9C4E0]/60"
        style={{ transform: "rotate(-3deg)" }}
      />
      <div className="relative aspect-square w-full overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover hover:scale-105 transition-all duration-500 hover:cursor-pointer" />
      </div>
    </div>
  );
}

export default function Story() {
  return (
    <section id="story" className="section-pad relative overflow-hidden bg-white">
      <div className="mx-auto max-w-sm lg:max-w-5xl">
        <div className="flex justify-center">
          <TopBranch />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`${dancing.className} mt-2 text-center text-6xl font-bold text-[#1A3B69]`}
        >
          Our Story
        </motion.h2>

        <div className="mt-3 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-[#C7D1E2]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#1A3B69]" />
          <span className="h-px w-16 bg-[#C7D1E2]" />
        </div>

        <p className={`${caveat.className} mt-6 text-center text-xl leading-7 text-[#3A4A63]`}>
          Some stories are written by fate,
          <br />
          ours is my favourite.
        </p>

        <div className="mt-3 flex justify-center">
          <HeartIcon />
        </div>

        <div className="relative mt-16 lg:hidden">
          <div className="absolute bottom-2 left-[27px] top-2 border-l border-dashed border-[#C7D1E2]" />

          <div className="space-y-14">
            {milestones.map((m, index) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.05 }}
                className="flex gap-4"
              >
                <div className="relative flex w-14 shrink-0 flex-col items-center pt-1">
                  <p className="heading-font whitespace-nowrap text-center text-[13px] leading-tight text-[#1A3B69]">
                    {m.year}
                  </p>
                  <span className="relative z-10 mt-2 h-2.5 w-2.5 rounded-full border border-white bg-[#1A3B69]" />
                  <div className="mt-3">{m.icon}</div>
                </div>

                <div className="flex-1">
                  <h3 className={`${dancing.className} text-3xl font-bold text-[#26467A]`}>
                    {m.title}
                  </h3>
                  <div className="mt-1 h-px w-20 bg-[#C7D1E2]" />

                  <p className="mt-3 text-sm leading-6 text-[#4A5A78]">
                    {m.description}
                  </p>

                  <div className="mt-2">
                    <HeartIcon />
                  </div>

                  <Polaroid
                    image={m.image}
                    title={m.title}
                    rotate={m.rotate}
                    className="ml-auto mt-5 w-40"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative mt-20 hidden lg:block">
          <div className="absolute bottom-2 left-1/2 top-2 -translate-x-1/2 border-l border-dashed border-[#C7D1E2]" />

          <div className="space-y-24">
            {milestones.map((m, index) => {
              const isReversed = index % 2 === 1;

              return (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-10"
                >
                  <div className={isReversed ? "order-3 text-left" : "order-1 text-right"}>
                    <p className="heading-font text-[13px] tracking-wide text-[#1A3B69]">
                      {m.year}
                    </p>
                    <h3 className={`${dancing.className} mt-2 text-4xl font-bold text-[#26467A]`}>
                      {m.title}
                    </h3>
                    <div
                      className={`mt-2 h-px w-20 bg-[#C7D1E2] ${isReversed ? "" : "ml-auto"}`}
                    />
                    <p className="mt-4 max-w-sm text-sm leading-6 text-[#4A5A78] lg:max-w-md">
                      {m.description}
                    </p>
                    <div className={`mt-3 ${isReversed ? "" : "flex justify-end"}`}>
                      <HeartIcon />
                    </div>
                  </div>

                  <div className="relative z-10 order-2 flex flex-col items-center gap-3">
                    <span className="h-3 w-3 rounded-full border-2 border-white bg-[#1A3B69]" />
                    {m.icon}
                  </div>

                  <div className={isReversed ? "order-1 flex justify-end" : "order-3"}>
                    <Polaroid
                      image={m.image}
                      title={m.title}
                      rotate={m.rotate}
                      className="w-48"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center lg:mt-24">
          <p className={`${caveat.className} text-lg text-[#4A5A78]`}>Love,</p>
          <p className={`${dancing.className} mt-1 text-2xl font-bold text-[#1A3B69]`}>
            Akshay &amp; Sneha
          </p>
          <div className="mt-3 flex justify-center">
            <HeartIcon />
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <CornerFlower />
        </div>
      </div>
    </section>
  );
}
