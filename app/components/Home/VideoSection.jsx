
"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export default function HeroSection() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    const video = videoRef.current;

    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  };

  return (
    <section className="relative w-full min-h-[600px] h-[85vh] max-h-[850px] overflow-hidden">

      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
      >
        <source src="/video/sample1.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">

          <div className="max-w-2xl text-white">

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
              Welcome to Lasata Department Store
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Everything You Need,
              <span className="block text-yellow-400">
                All in One Place.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-200 sm:text-lg">
              Discover everyday essentials, quality groceries, and
              household products at affordable prices. At Lasata,
              your comfort and satisfaction always come first.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/about/about"
                className="rounded-lg bg-yellow-400 px-7 py-3.5 font-semibold text-gray-900 transition hover:bg-yellow-300"
              >
                Discover More
              </Link>

              <Link
                href="/contact"
                className="rounded-lg border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                Contact Us
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Mute Button */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/60 text-xl text-white backdrop-blur-sm hover:bg-black/80"
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

    </section>
  );
}
