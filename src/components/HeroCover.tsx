"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_SLIDES = [
  {
    src: "/images/butler-pantry.jpg",
    alt: "Altadore Custom 2K Charcoal Inset Cabinetry & White Oak Scullery",
    tag: "01 · Altadore Scullery",
    spec: "2K Charcoal Inset · Unlacquered Brass · White Oak",
    href: "/work/altadore-scullery-bar",
  },
  {
    src: "/images/kitchen-oak-3.jpg",
    alt: "Elbow Park Minimalist Custom Kitchen & Integrated Oven Wall",
    tag: "02 · Elbow Park Residence",
    spec: "1.5 mm Shadow-Gap Slab · Integrated Espresso Tower",
    href: "/work/elbow-park-timber-kitchen",
  },
  {
    src: "/images/kitchen-7214158.jpg",
    alt: "Upper Mount Royal Slab Cabinetry & Book-Matched Walnut Wall",
    tag: "03 · Mount Royal Kitchen",
    spec: "Book-Matched Black Walnut · Full-Slab Stone",
    href: "/work/mount-royal-walnut-kitchen",
  },
];

export function HeroCover() {
  const containerRef = useRef<HTMLElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Scroll-triggered cinematic framing: full-bleed cover compresses smoothly into an architectural plate
  const framePadding = useTransform(smoothProgress, [0, 0.75], [0, 28]);
  const frameRadius = useTransform(smoothProgress, [0, 0.75], [0, 6]);
  const mediaScale = useTransform(smoothProgress, [0, 1], [1.08, 1.0]);
  const mediaY = useTransform(smoothProgress, [0, 1], ["0%", "-6%"]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.8], [0.46, 0.72]);
  const copyY = useTransform(smoothProgress, [0, 0.85], [0, -70]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.65], [1, 0.15]);
  const specBarY = useTransform(smoothProgress, [0, 0.6], [24, 0]);
  const specBarOpacity = useTransform(smoothProgress, [0.05, 0.45], [0.88, 1]);

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <section
      ref={containerRef}
      className="relative h-[145svh] bg-[#F5F2EC]"
      aria-label="Northline Joinery Hero Showcase"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        {/* Dynamic Inset Architectural Frame */}
        <motion.div
          style={{
            padding: framePadding,
          }}
          className="w-full h-full"
        >
          <motion.div
            style={{ borderRadius: frameRadius }}
            className="relative w-full h-full overflow-hidden bg-[#191714]"
          >
            {/* Living Full-Bleed Architectural Slideshow with Scroll Parallax */}
            <motion.div
              style={{ scale: mediaScale, y: mediaY }}
              className="absolute inset-0 w-full h-[112%] -top-[6%]"
            >
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeSlide.src}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.4, ease: EASE }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Atmospheric Scrims for High-Contrast Editorial Legibility */}
            <motion.div
              style={{ opacity: overlayOpacity }}
              className="absolute inset-0 bg-[#141311] pointer-events-none"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#141311]/90 via-[#141311]/25 to-[#141311]/55 pointer-events-none"
              aria-hidden="true"
            />

            {/* Hero Foreground Editorial Copy */}
            <div className="relative z-10 h-full max-w-[1380px] mx-auto px-6 md:px-10 pt-24 pb-8 md:pb-12 flex flex-col justify-between">
              {/* Top Architectural Coordinate Line */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
                className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-[#E6DFD3]/85"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className="w-6 h-[1px] bg-[#B89163]" />
                  Calgary, Alberta · Custom Kitchens &amp; Millwork
                </span>
                <span className="hidden sm:inline">0.5 mm Tolerance Standard</span>
              </motion.div>

              {/* Center-Lower Impact Headline & Primary Hooks */}
              <motion.div
                style={{ y: copyY, opacity: copyOpacity }}
                className="my-auto pt-8 md:pt-12 max-w-5xl"
              >
                <h1 className="font-serif text-[clamp(2.75rem,7vw,6.7rem)] font-medium leading-[0.95] tracking-[-0.025em] text-[#FAF8F4]">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                    >
                      Quiet architecture
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, delay: 0.22, ease: EASE }}
                    >
                      in <em className="italic text-[#D4AD7D]">solid timber</em> &amp; stone.
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.36, ease: EASE }}
                  className="mt-6 text-[15px] md:text-[17px] leading-[1.65] text-[#DED8CD] max-w-xl"
                >
                  Bespoke kitchens, architectural built-ins, and heirloom cabinetry engineered for Alberta’s dry winters — milled and installed by our own Southeast Calgary makers.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.48, ease: EASE }}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <Link
                    href="#inquire"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#FAF8F4] text-[#141311] hover:bg-[#D4AD7D] hover:text-[#141311] transition-colors duration-300"
                  >
                    Book Site Measure
                    <ArrowDownRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="#work"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF8F4] border border-white/30 hover:border-[#FAF8F4] hover:bg-white/10 backdrop-blur-xs transition-all duration-300"
                  >
                    Explore Commissions
                  </Link>
                </motion.div>
              </motion.div>

              {/* Bottom Scroll-Triggered Commission & Spec Dock */}
              <motion.div
                style={{ y: specBarY, opacity: specBarOpacity }}
                className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`View featured project ${idx + 1}: ${s.tag}`}
                        className={`h-[2px] transition-all duration-500 ${
                          idx === slideIdx
                            ? "w-9 bg-[#D4AD7D]"
                            : "w-4 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>

                  <Link
                    href={activeSlide.href}
                    className="group inline-flex items-center gap-2.5 text-xs text-[#FAF8F4]/90 hover:text-[#D4AD7D] transition-colors"
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#D4AD7D]">
                      {activeSlide.tag}
                    </span>
                    <span className="hidden md:inline text-[#C8C2B8]">— {activeSlide.spec}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {/* Animated Scroll Cue */}
                <a
                  href="#work"
                  className="hidden sm:inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] uppercase text-[#DED8CD] hover:text-[#FAF8F4] transition-colors"
                >
                  <span>Scroll to Explore</span>
                  <span className="relative w-5 h-8 rounded-full border border-white/35 flex justify-center pt-1.5">
                    <motion.span
                      animate={{ y: [0, 8, 0], opacity: [1, 0.25, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                      className="w-[2px] h-2 rounded-full bg-[#D4AD7D]"
                    />
                  </span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
