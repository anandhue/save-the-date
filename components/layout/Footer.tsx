"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="section-pad bg-white">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="section-inner-narrow text-center"
      >
        <div className="mx-auto h-px w-20 bg-[#A3B2CA]" />

        <div className="mt-10 text-4xl text-[#778FB2]">❤</div>

        <h2 className="heading-font mt-8 text-5xl leading-tight text-[#1A3B69] md:text-6xl">
          The Beginning
          <br />
          Of Forever
        </h2>

        <p className="mt-8 text-base text-[#5C6E8C]">
          Thank you for celebrating
          <br />
          this special day with us.
        </p>

        <div className="mx-auto mt-10 h-px w-16 bg-[#A3B2CA]" />

        <h3 className="heading-font mt-10 text-5xl text-[#778FB2] md:text-6xl">
          Akshay
        </h3>

        <div className="my-3 text-3xl text-[#778FB2]">&</div>

        <h3 className="heading-font text-5xl text-[#778FB2] md:text-6xl">
          Sneha
        </h3>

        <p className="mt-8 text-sm tracking-[0.35em] text-[#5C6E8C] uppercase">
          23 August 2026
        </p>
      </motion.div>
    </footer>
  );
}
