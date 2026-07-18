"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Cormorant_Garamond, Poppins } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FBFBFD]">
      <Image
        src="/images/hero-bg.webp"
        alt=""
        fill
        priority
        className="pointer-events-none absolute inset-0 object-cover object-center opacity-90 select-none"
      />

      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div
            key="intro"
            className="absolute inset-0 flex items-center justify-center bg-transparent"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: {
                duration: 0.9,
                ease,
              },
            }}
          >
            <motion.div
              className="px-6 text-center md:px-10"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.25,
                  },
                },
              }}
            >
              <motion.p
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 25,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.8,
                      ease,
                    },
                  },
                }}
                className={`${poppins.className} text-[13px] tracking-[0.5em] text-[#1A3B69]`}
              >
                SAVE THE DATE
              </motion.p>

              <motion.h2
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 25,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.9,
                      ease,
                    },
                  },
                }}
                className={`${cormorant.className} mt-7 text-[48px] text-[#1A3B69] md:text-6xl`}
              >
                As We Begin
              </motion.h2>

              <motion.h1
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 25,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 1,
                      ease,
                    },
                  },
                }}
                className={`${cormorant.className} text-[60px] text-[#778FB2] md:text-7xl`}
              >
                Forever
              </motion.h1>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="hero"
            className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16 md:px-10 md:py-20 lg:px-16"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
            }}
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 45,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: 1,
                ease,
              }}
              className="relative z-10 mx-auto w-full max-w-md rounded-[40px] border border-[#D5DDEB] bg-white/95 px-10 py-16 shadow-[0_12px_40px_rgba(0,0,0,.08)] backdrop-blur-sm md:max-w-lg md:px-14 md:py-20"
            >
              <motion.p
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.2,
                }}
                className={`${poppins.className} font-medium text-center text-sm tracking-[0.45em] text-[#1A3B69]`}
              >
                SAVE THE DATE
              </motion.p>

              <div className="mt-14 flex flex-col items-center">
                <motion.h1
                  initial={{
                    opacity: 0,
                    y: 35,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.45,
                    duration: 0.9,
                    ease,
                  }}
                  className={`${cormorant.className} text-center text-[66px] leading-none text-[#778FB2] md:text-7xl`}
                >
                  Akshay
                </motion.h1>

                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.7,
                    duration: 0.6,
                  }}
                  className={`${cormorant.className} my-5 text-center text-4xl text-[#778FB2]`}
                >
                  &
                </motion.div>

                <motion.h2
                  initial={{
                    opacity: 0,
                    y: 35,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.95,
                    duration: 0.9,
                    ease,
                  }}
                  className={`${cormorant.className} text-center text-[66px] leading-none text-[#778FB2] md:text-7xl`}
                >
                  Sneha
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 1.2,
                    duration: 0.8,
                    ease,
                  }}
                  className={`${poppins.className} font-medium mt-10 text-center text-sm tracking-[0.45em] text-[#5C77A5] uppercase`}
                >
                  ARE GETTING MARRIED
                </motion.p>

                <motion.div
                  initial={{
                    opacity: 0,
                    scaleX: 0,
                  }}
                  animate={{
                    opacity: 1,
                    scaleX: 1,
                  }}
                  transition={{
                    delay: 1.45,
                    duration: 0.8,
                    ease,
                  }}
                />

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 1.65,
                    duration: 0.8,
                    ease,
                  }}
                  className="mt-10 text-center"
                >
                  <p
                    className={`${poppins.className} font-medium text-sm tracking-[0.45em] text-[#1A3B69] uppercase`}
                  >
                    Sunday
                  </p>

                  <h3
                    className={`${cormorant.className} mt-4 text-[36px] leading-tight text-[#1A3B69] md:text-4xl`}
                  >
                    23 August 2026
                  </h3>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
