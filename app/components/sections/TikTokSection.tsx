
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Music2, ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  {
    id: "7608550869218430228",
    title: "Location of Lasata",
  },
  {
    id: "7719736235161570578",
    title: "Explore Lasata Products",
  },
  {
    id: "7719033470634233106",
    title: "👀 Shark Tank Nepal मा देख्नुभएको त्यो Product अब दमौलीमै! हो, तपाईंले Shark Tank Nepal मा देख्नुभएको KODALI अब LASATA Department Store मा उपलब्ध छ! 🔥",
  },
  
];

export default function TikTokCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const previous = () => {
    setActiveIndex((current) =>
      (current - 1 + videos.length) % videos.length
    );
  };

  const next = () => {
    setActiveIndex((current) =>
      (current + 1) % videos.length
    );
  };

  return (
    <section className="bg-slate-950 py-20 px-5 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-blue-400 font-semibold
            uppercase tracking-widest text-sm">
            Follow Our Journey
          </span>

          <h2 className="text-3xl md:text-5xl font-bold
            text-white mt-3">
            Life at Lasata
          </h2>

          <p className="text-slate-400 mt-4">
            Discover our products, people and everyday moments.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center">

          {/* Previous button */}
          <button
            onClick={previous}
            aria-label="Previous video"
            className="absolute left-0 md:left-8 z-30
            bg-white/10 hover:bg-blue-600 text-white
            p-3 rounded-full backdrop-blur"
          >
            <ChevronLeft size={25} />
          </button>

          <div className="flex items-center justify-center
            gap-4 md:gap-8 w-full">

            {videos.map((video, index) => {
              const isActive = index === activeIndex;

              const distance =
                (index - activeIndex + videos.length) %
                videos.length;

              const isSide =
                distance === 1 ||
                distance === videos.length - 1;

              if (!isActive && !isSide) return null;

              return (
                <motion.div
                  key={video.id}
                  layout
                  onClick={() => setActiveIndex(index)}
                  animate={{
                    scale: isActive ? 1 : 0.78,
                    opacity: isActive ? 1 : 0.5,
                    filter: isActive
                      ? "blur(0px)"
                      : "blur(1px)",
                  }}
                  transition={{ duration: 0.4 }}
                  className={`shrink-0 cursor-pointer
                    rounded-2xl overflow-hidden
                    ${isActive
                      ? "w-[270px] md:w-[325px] z-20"
                      : "w-[170px] md:w-[230px] z-10"
                    }`}
                >
                  <div className="aspect-[9/16] bg-slate-900
                    rounded-2xl overflow-hidden shadow-2xl">

                    {isActive ? (
                      <iframe
                        key={video.id}
                        src={`https://www.tiktok.com/player/v1/${video.id}?music_info=1&description=1&autoplay=1&muted=1`}
                        title={video.title}
                        className="w-full h-full"
                        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                        allowFullScreen
                        loading="eager"
                      />
                    ) : (
                      <button
                        className="w-full h-full bg-slate-800
                        flex flex-col items-center justify-center
                        text-white gap-3"
                        onClick={() => setActiveIndex(index)}
                      >
                        <Music2 size={35} />
                        <span className="text-sm font-semibold">
                          Play Video
                        </span>
                      </button>
                    )}

                  </div>

                  <h3 className="text-white text-center
                    font-semibold mt-3 text-sm">
                    {video.title}
                  </h3>

                </motion.div>
              );
            })}

          </div>

          {/* Next button */}
          <button
            onClick={next}
            aria-label="Next video"
            className="absolute right-0 md:right-8 z-30
            bg-white/10 hover:bg-blue-600 text-white
            p-3 rounded-full backdrop-blur"
          >
            <ChevronRight size={25} />
          </button>

        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-10">
          {videos.map((video, index) => (
            <button
              key={video.id}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show video ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                activeIndex === index
                  ? "w-8 bg-blue-500"
                  : "w-2 bg-slate-600"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
