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
    <section id="materials" className="bg-[#141311] text-[#F5F2EC] py-20 md:py-28">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <FadeRise className="lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#B89163]">
              Materiality &amp; Climate
            </span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl font-medium tracking-[-0.015em] leading-[1.06]">
              Timber for <em className="italic text-[#B89163]">dry Chinook</em> seasons.
            </h2>

            <div className="mt-8 border-t border-white/10">
              {TIMBER_LIBRARY.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left py-4 px-2 border-b border-white/10 flex items-center justify-between gap-4 transition-colors ${
                      isActive ? "text-[#F5F2EC]" : "text-[#8E877E] hover:text-[#D5CFC4]"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className="w-8 h-8 rounded-full border border-white/20 shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${item.swatchHex} 0%, ${item.swatchSecondary} 100%)`,
                        }}
                      />
                      <span>
                        <span className="block text-sm font-medium">{item.name}</span>
                        <span className="block font-mono text-[10px] tracking-[0.14em] uppercase opacity-70 mt-0.5">
                          {item.finish}
                        </span>
                      </span>
                    </span>

                    <span className="font-mono text-[11px] tracking-[0.16em]">
                      {isActive ? "ACTIVE" : item.code.split(" ")[2]}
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
                className="bg-[#1C1A17] border border-white/10 overflow-hidden"
              >
                <div className="relative aspect-[16/9] w-full bg-[#24211D]">
                  <Image
                    src={TIMBER_IMAGES[active.id] ?? "/images/butler-pantry.jpg"}
                    alt={active.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 bg-[#141311]/85 backdrop-blur-xs px-4 py-3 border border-white/10">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#B89163]">
                        {active.code}
                      </span>
                      <h3 className="font-serif text-2xl font-medium text-[#FAF8F4]">
                        {active.name}
                      </h3>
                    </div>
                    <div
                      className="w-10 h-10 rounded-full border border-white/25 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${active.swatchHex} 0%, ${active.swatchSecondary} 100%)`,
                      }}
                    />
                  </div>
                </div>

                <div className="p-6 md:p-8 grid grid-cols-2 sm:grid-cols-4 gap-5">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8E877E]">
                      Core
                    </div>
                    <div className="mt-1 text-xs text-[#F5F2EC]">{active.core}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8E877E]">
                      Moisture
                    </div>
                    <div className="mt-1 text-xs text-[#F5F2EC]">{active.moisture}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8E877E]">
                      Best For
                    </div>
                    <div className="mt-1 text-xs text-[#F5F2EC]">{active.applications}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8E877E]">
                      Edge Profile
                    </div>
                    <div className="mt-1 text-xs text-[#F5F2EC]">{active.edgeDetail}</div>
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
