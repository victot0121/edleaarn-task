"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Can I add any YouTube video?",
    a: "Yes! Our platform supports regular, short, and live YouTube links.",
  },
  {
    q: "Do my videos save after refresh?",
    a: "Yes, videos are stored locally in your browser using localStorage.",
  },
  {
    q: "Is this platform free?",
    a: "Absolutely. This project is a demo EdTech platform and 100% free.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="mx-auto max-w-3xl px-6 py-16" id="faq">
      <h2 className="mb-8 text-center text-3xl font-bold text-gray-800">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-200 bg-white shadow-sm"
          >
            <button
              className="flex w-full items-center justify-between px-4 py-3 text-left text-lg font-medium"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <span>{open === i ? "−" : "+"}</span>
            </button>

            {/* Animated Answer */}
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 text-gray-600">{item.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
