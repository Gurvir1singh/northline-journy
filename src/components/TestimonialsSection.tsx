"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

const REVIEWS = [
  {
    id: "elbow-park",
    name: "Dan & Priya Patel",
    place: "Elbow Park · Full Kitchen",
    quote:
      "They showed up on time, measured everything twice, and built every cabinet right here in Calgary. Every single door lines up straight and the drawers glide without a sound.",
    image: "/images/kitchen-hamptons.jpg",
  },
  {
    id: "altadore",
    name: "Rachel & Tom Evans",
    place: "Altadore · Pantry & Coffee Bar",
    quote:
      "We wanted a hidden coffee bar so our kitchen counter stays clean. The pocket doors slide away so smoothly, and the white oak shelves feel super solid.",
    image: "/images/butler-pantry.jpg",
  },
  {
    id: "springbank",
    name: "Mark Friesen",
    place: "Springbank · Custom Home Builder",
    quote:
      "I work with a lot of trades around Calgary, and Northline is one of the few shops that hits their dates every time. Their install crew leaves the house spotless.",
    image: "/images/kitchen-jeremy.jpg",
  },
];

export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = REVIEWS[activeIdx];

  return (
    <section className="py-20 md:py-28 bg-[#E6EDE0] hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <FadeRise className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10">
          <div>
            <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#5C7A52]">
              Real Calgary Homes
            </span>
            <h2 className="mt-2 text-3xl md:text-5xl font-semibold tracking-[-0.025em] text-[#121C16]">
              Hear from folks we’ve built for.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {REVIEWS.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors ${
                  idx === activeIdx
                    ? "bg-[#121C16] text-white"
                    : "bg-white text-[#121C16] border border-[#121C16]/15 hover:border-[#121C16]"
                }`}
              >
                {rev.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </FadeRise>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-sm hairline-all overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[380px] bg-[#F3F6F0]">
              <Image
                src={current.image}
                alt={current.place}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-1 text-[#5C7A52]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <blockquote className="mt-6 text-xl md:text-3xl font-medium leading-[1.35] tracking-[-0.015em] text-[#121C16]">
                  “{current.quote}”
                </blockquote>
              </div>

              <div className="pt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-base font-semibold text-[#121C16]">
                    {current.name}
                  </div>
                  <div className="text-sm text-[#425247]">{current.place}</div>
                </div>
                <span className="text-xs font-semibold text-[#5C7A52]">
                  {activeIdx + 1} of {REVIEWS.length}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
