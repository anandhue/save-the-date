"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export default function Countdown() {
  const targetDate = new Date("2026-08-23T09:00:00").getTime();

  const getTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    setTimeLeft(getTimeLeft());

    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      label: "Days",
      value: timeLeft.days,
    },
    {
      label: "Hours",
      value: timeLeft.hours,
    },
    {
      label: "Minutes",
      value: timeLeft.minutes,
    },
    {
      label: "Seconds",
      value: timeLeft.seconds,
    },
  ];

  return (
    <section id="countdown" className="section-pad bg-[#F7FAFD]">
      <div className="section-inner">
        <p className="text-center text-sm uppercase tracking-[0.35em] text-[#5C6E8C]">
          Countdown
        </p>

        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {cards.map((card) => (
            <div
              key={card.label}
              className="rounded-3xl border border-[#89CFF0]/50 bg-white p-7 text-center shadow-md md:p-8"
            >
              <h2 className="heading-font text-6xl text-[#778FB2] md:text-5xl lg:text-6xl">
                {card.value}
              </h2>

              <p className="mt-3 text-xs uppercase tracking-[0.35em] text-[#5C6E8C]">
                {card.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
