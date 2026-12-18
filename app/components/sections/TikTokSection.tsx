
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    <section className="bg-slate-950 py-16 md:py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-blue-400 font-semibold uppercase tracking-widest text-xs md:text-sm">
            Follow Our Journey
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Life at Lasata
          </h2>

          <p className="text-slate-400 mt-4 text-sm md:text-base">
            Discover our products, people and everyday moments.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center w-full">

          {/* Previous */}
          <button
            onClick={previous}
            aria-label="Previous video"
            className="absolute left-0 md:left-4 lg:left-8 z-30
            bg-white/10 hover:bg-blue-600 text-white
            p-2 md:p-3 rounded-full backdrop-blur transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Videos */}
          <div className="flex items-center justify-center w-full gap-2 md:gap-6">

            {videos.map((video, index) => {
              const isActive = index === activeIndex;

              const distance =
                (index - activeIndex + videos.length) %
                videos.length;

              const isSide =
                distance === 1 ||
                distance === videos.length - 1;

              return (
                <motion.div
                  key={video.id}
                  layout
                  onClick={() => setActiveIndex(index)}
                  animate={{
                    scale: isActive ? 1 : 0.78,
                    opacity: isActive ? 1 : 0.45,
                  }}
                  transition={{ duration: 0.4 }}
                  className={`
                    ${isActive ? "flex" : "hidden md:flex"}
                    flex-col shrink-0 cursor-pointer
                    rounded-2xl overflow-hidden
                    ${isActive
                      ? "w-[min(72vw,325px)] z-20"
                      : "w-[190px] lg:w-[230px] z-10"
                    }
                  `}
                >
                  <div className="aspect-[9/16] bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">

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
                        className="w-full h-full bg-slate-800 flex flex-col items-center justify-center text-white gap-3"
                        onClick={() => setActiveIndex(index)}
                      >
                        <Music2 size={35} />
                        <span className="text-sm font-semibold">
                          Play Video
                        </span>
                      </button>
                    )}

                  </div>

                  <h3 className="text-white text-center font-semibold mt-3 text-xs md:text-sm line-clamp-2">
                    {video.title}
                  </h3>
                </motion.div>
              );
            })}

          </div>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Next video"
            className="absolute right-0 md:right-4 lg:right-8 z-30
            bg-white/10 hover:bg-blue-600 text-white
            p-2 md:p-3 rounded-full backdrop-blur transition"
          >
            <ChevronRight size={24} />
          </button>

        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8 md:mt-10">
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
