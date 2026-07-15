"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg
      width="80"
      height="96"
      viewBox="0 0 80 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 92 C 36 68, 44 46, 40 6"
        stroke="#A9B8D4"
        strokeWidth="1.2"
      />
      {[
        { x: 40, y: 20, r: -35, s: 1 },
        { x: 40, y: 20, r: 35, s: -1 },
        { x: 40, y: 36, r: -32, s: 1 },
        { x: 40, y: 36, r: 32, s: -1 },
        { x: 40, y: 52, r: -30, s: 1 },
        { x: 40, y: 52, r: 30, s: -1 },
        { x: 40, y: 68, r: -28, s: 1 },
        { x: 40, y: 68, r: 28, s: -1 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.x + leaf.s * 12}
          cy={leaf.y}
          rx="9"
          ry="4"
          transform={`rotate(${leaf.r} ${leaf.x + leaf.s * 12} ${leaf.y})`}
          stroke="#A9B8D4"
          strokeWidth="1"
          fill="none"
        />
      ))}
    </svg>
  );
}

function OrnateDivider({ size = "lg" }: { size?: "lg" | "sm" }) {
  const lineWidth = size === "lg" ? "w-24" : "w-16";
  return (
    <div className="flex items-center justify-center gap-3">
      <span className={`h-px ${lineWidth} bg-[#A3B2CA]`} />
      <span
        className="text-[#778FB2]"
        style={{ fontSize: size === "lg" ? 12 : 10 }}
      >
        ✦
      </span>
      <span className={`h-px ${lineWidth} bg-[#A3B2CA]`} />
    </div>
  );
}

function EventBlock({
  title,
  time,
  venue,
  location,
  href,
  delay,
}: {
  title: string;
  time: string;
  venue: string;
  location: string;
  href: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      className="text-center lg:flex-1"
    >
      <h3 className="heading-font text-[38px] text-[#1A3B69] md:text-4xl lg:text-[42px]">
        {title}
      </h3>

      <div className="mt-4 mb-6">
        <OrnateDivider size="sm" />
      </div>

      <p className="heading-font text-lg text-[#7E93BE]">{time}</p>

      <p className="heading-font mt-3 text-xl font-medium text-[#1A3B69]">
        {venue}
      </p>
      <p className="mt-1 text-sm text-[#8497B5]">{location}</p>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#A3B2CA] px-7 py-3 text-xs uppercase tracking-[0.25em] text-[#1A3B69] transition hover:bg-[#F7FAFD]"
      >
        Get Directions
        <ArrowRight size={14} />
      </a>
    </motion.div>
  );
}

export default function Programme() {
  return (
    <section id="programme" className="section-pad bg-white">
      <div className="mx-auto max-w-sm lg:max-w-4xl">
        <div className="flex justify-center">
          <Sprig />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-6 text-center text-xs uppercase tracking-[0.45em] text-[#778FB2]"
        >
          The Day&apos;s Programme
        </motion.p>

        <div className="mt-5 mb-16">
          <OrnateDivider size="lg" />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">
          <EventBlock
            title="Wedding Ceremony"
            time="9:30 AM – 10:30 AM"
            venue="Sree Vadakurumba Temple"
            location="Thiroor, Kerala"
            href="https://maps.app.goo.gl/d45ZkDZywPdx6HFD8"
            delay={0}
          />

          <div className="my-16 lg:my-0 lg:flex lg:shrink-0 lg:items-stretch lg:px-2">
            <div className="lg:hidden">
              <OrnateDivider size="lg" />
            </div>
            <div className="hidden min-h-[12rem] flex-col items-center justify-center gap-4 lg:flex">
              <span className="w-px flex-1 bg-[#A3B2CA]" />
              <span className="text-[#778FB2]" aria-hidden="true">
                ✦
              </span>
              <span className="w-px flex-1 bg-[#A3B2CA]" />
            </div>
          </div>

          <EventBlock
            title="Reception"
            time="6:00 PM – 10:00 PM"
            venue="Golden Villas & Resorts"
            location="Poomala"
            href="https://maps.app.goo.gl/dwyUJjc1V98JKmwNA?g_st=aw"
            delay={0.1}
          />
        </div>

        <div className="mt-16 flex justify-center">
          <Sprig className="rotate-180" />
        </div>
      </div>
    </section>
  );
}
