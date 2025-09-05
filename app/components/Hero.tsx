"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Learn Smarter, Grow Faster",
    text: "Watch learning videos, save your favorites, and continue where you left off all in one place.",
    cta: "Get Started",
    bgImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Build Your Knowledge",
    text: "Access curated content and AI driven recommendations tailored for your learning journey.",
    cta: "Browse Videos",
    bgImage: "https://share.google/images/qMqY5afYqBb8eS062",
  },
  {
    title: "Achieve Your Goals",
    text: "Track your progress and unlock your full potential with structured learning paths.",
    cta: "Start Now",
    bgImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-gray-500 mb-20">
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundImage: `url(${slides[index].bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
            <h1 className="mb-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
              {slides[index].title}
            </h1>
            <p className="mb-6 text-lg sm:text-xl">{slides[index].text}</p>
          </div>
        </motion.div>

      </AnimatePresence>


      {/* Navigation Dots */}
      <div className="absolute bottom-6 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-3 w-3 rounded-full transition ${i === index ? "bg-white" : "bg-white/40"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
