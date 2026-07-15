"use client";

import { motion } from "framer-motion";
import { MessageCircleHeart } from "lucide-react";

export default function RSVP() {
  return (
    <section id="rsvp" className="section-pad bg-white">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="section-inner-narrow text-center"
      >
        <p className="text-xs tracking-[0.45em] text-[#5C6E8C] uppercase">
          RSVP
        </p>

        <div className="mx-auto mt-5 h-px w-20 bg-[#A3B2CA]" />

        <h2 className="heading-font mt-10 text-4xl leading-tight text-[#1A3B69] md:text-5xl">
          We Look Forward
          <br />
          To Celebrating
          <br />
          With You
        </h2>

        <p className="mt-6 text-[15px] leading-7 text-[#5C6E8C] md:text-base">
          Your presence will make
          <br />
          our wedding day
          <br />
          even more memorable.
        </p>

        <a
          href="https://wa.me/447442156286?text=Hi%20Akshay%20and%20Sneha!%20Congratulations.%20I%20am%20looking%20forward%20to%20celebrating%20your%20special%20day."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#889DBE] px-8 py-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#7386AC]"
        >
          <MessageCircleHeart size={20} />
          RSVP on WhatsApp
        </a>

        <p className="mt-10 text-sm text-[#8497B5] italic">
          With love,
          <br />
          Akshay & Sneha
        </p>
      </motion.div>
    </section>
  );
}
