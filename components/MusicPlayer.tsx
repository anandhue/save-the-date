"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  // Play / Pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;

    if (playing) {
      audio.play().catch(() => {
        setPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [playing]);

  // Try autoplay on page load
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;

    const startMusic = async () => {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        // Autoplay blocked by browser (expected on iPhone Safari)
      }
    };

    startMusic();
  }, []);

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/song.m4a" type="audio/mp4" />
      </audio>

      <button
        onClick={() => setPlaying(!playing)}
        aria-label="Music Player"
        className="fixed bottom-6 right-6 z-50"
      >
        <div
          className={`relative flex h-16 w-16 items-center justify-center rounded-full bg-[#1F1F1F] shadow-2xl transition-all duration-300 ${
            playing
              ? "vinyl-playing scale-105"
              : "hover:scale-105"
          }`}
        >
          {/* Outer Ring */}
          <div className="absolute inset-0 rounded-full border border-white/10" />

          {/* Vinyl Grooves */}
          <div className="absolute h-[54px] w-[54px] rounded-full border border-white/10" />
          <div className="absolute h-[42px] w-[42px] rounded-full border border-white/10" />
          <div className="absolute h-[30px] w-[30px] rounded-full border border-white/10" />

          {/* Rotating Center */}
          <div
            className={`absolute inset-0 flex items-center justify-center ${
              playing ? "animate-[spin_8s_linear_infinite]" : ""
            }`}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#889DBE]">
              {playing ? (
                <Pause
                  size={13}
                  strokeWidth={2.5}
                  className="text-white"
                />
              ) : (
                <Play
                  size={13}
                  strokeWidth={2.5}
                  fill="white"
                  className="ml-[2px] text-white"
                />
              )}
            </div>
          </div>
        </div>
      </button>
    </>
  );
}
