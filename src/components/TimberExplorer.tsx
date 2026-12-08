"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { TIMBER_LIBRARY } from "@/data/joinery";
import { FadeRise } from "./MotionPrimitives";

const TIMBER_IMAGES: Record<string, string> = {
  "rift-oak": "/images/kitchen-modern-wood.jpg",
  "black-walnut": "/images/bath-545012.jpg",
  "spruce-lacquer": "/images/butler-pantry.jpg",
  "smoked-ash": "/images/bath-7045352.jpg",
};

export function TimberExplorer() {
  const [activeId, setActiveId] = useState(TIMBER_LIBRARY[0].id);
  const active = TIMBER_LIBRARY.find((t) => t.id === activeId) ?? TIMBER_LIBRARY[0];

  return (
    <section id="materials" className="bg-[#121C16] text-white py-20 md:py-28">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <FadeRise className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#B8CCA9]">
              Wood &amp; Paint Choices
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08]">
              Pick the look you love.
            </h2>

            {/* Clean Swatch Selector — No Extra Code Columns */}
            <div className="mt-8 border-t border-white/15">
              {TIMBER_LIBRARY.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left py-4 px-3 border-b border-white/15 flex items-center gap-4 transition-colors rounded-sm ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-[#B6C4B9] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-full border border-white/25 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${item.swatchHex} 0%, ${item.swatchSecondary} 100%)`,
                      }}
                    />
                    <span>
                      <span className="block text-base font-semibold">{item.name}</span>
                      <span className="block text-xs text-[#B6C4B9] mt-0.5">
                        {item.finish}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </FadeRise>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#1B2820] border border-white/15 rounded-sm overflow-hidden"
              >
                <div className="relative aspect-[16/9] w-full bg-[#121C16]">
                  <Image
                    src={TIMBER_IMAGES[active.id] ?? "/images/butler-pantry.jpg"}
                    alt={active.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 bg-[#121C16]/88 backdrop-blur-xs px-5 py-3.5 rounded-sm border border-white/15">
                    <h3 className="text-xl md:text-2xl font-semibold text-white">
                      {active.name}
                    </h3>
                    <div
                      className="w-9 h-9 rounded-full border border-white/30 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${active.swatchHex} 0%, ${active.swatchSecondary} 100%)`,
                      }}
                    />
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <p className="text-sm leading-relaxed text-[#DDE6D8] mb-6">
                    {active.summary}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-5 border-t border-white/12">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.04em] text-[#B8CCA9]">
                        Feel
                      </div>
                      <div className="mt-1 text-sm text-white">{active.feel}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.04em] text-[#B8CCA9]">
                        Winter Safe
                      </div>
                      <div className="mt-1 text-sm text-white">{active.winterSafe}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.04em] text-[#B8CCA9]">
                        Best For
                      </div>
                      <div className="mt-1 text-sm text-white">{active.bestFor}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.04em] text-[#B8CCA9]">
                        Door Look
                      </div>
                      <div className="mt-1 text-sm text-white">{active.doorEdge}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
