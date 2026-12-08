"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

const PLATES = [
  {
    index: "01",
    location: "Elbow Park, Calgary",
    title: "Chevron Rift White Oak & Fluted Limestone Island",
    src: "/images/showroom-faura.jpg",
    alt: "Bespoke fluted limestone island and chevron rift-cut white oak cabinetry",
    href: "/work/elbow-park-timber-kitchen",
  },
  {
    index: "02",
    location: "Mount Royal, Calgary",
    title: "Fluted Oak Built-Ins & Stone Media Wall",
    src: "/images/hero-faura-main.jpg",
    alt: "Custom fluted oak shelving and stone fireplace media cabinetry",
    href: "/work/mount-royal-walnut-kitchen",
  },
  {
    index: "03",
    location: "Springbank, Foothills AB",
    title: "Bespoke Suite Shelving & Dressing Vanity",
    src: "/images/hero-faura-01.jpg",
    alt: "Custom illuminated oak suite shelving, brass trim, and fluted dressing vanity",
    href: "/work/springbank-suite-millwork",
  },
];

export function HeroStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PLATES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaWrapRef.current;
    if (!section || !media) return;

    const ctx = gsap.context(() => {
      // Restrained architectural vertical parallax on scroll — no jitter or gimmicks
      gsap.fromTo(
        media,
        { yPercent: 0, scale: 1.04 },
        {
          yPercent: -6,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = PLATES[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] pt-24 pb-10 md:pt-28 md:pb-14 bg-[#F5F2EC] flex flex-col justify-between hairline-b"
      aria-label="Northline Joinery Spatial Hero"
    >
      <div className="max-w-[1380px] w-full mx-auto px-6 md:px-10 flex-1 flex flex-col justify-between gap-10">
        {/* Top Spatial Typography Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-4 md:pt-6"
        >
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E653E] mb-5">
              <span className="w-6 h-[1px] bg-[#8E653E]" />
              Calgary, Alberta · Est. Foothills Craft
            </span>
            <h1 className="font-serif text-[clamp(3rem,6.8vw,6.2rem)] font-medium leading-[0.95] tracking-[-0.025em] text-[#141311]">
              Timber, <em className="italic font-normal text-[#8E653E]">measured.</em>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
            <p className="text-[15px] leading-relaxed text-[#534E47] lg:text-right max-w-sm">
              Architectural kitchens, bespoke cabinetry, and climate-stabilized joinery built in Southeast Calgary.
            </p>
            <Link
              href="#inquire"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141311] text-[#FAF8F4] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#8E653E] transition-colors duration-300"
            >
              Book a Site Measure
              <ArrowDownRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Spatial Architectural Stage with Interactive Plate Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="relative h-[50vh] min-h-[380px] md:h-[58vh] w-full overflow-hidden hairline-all bg-[#EAE4D8]"
        >
          <div ref={mediaWrapRef} className="absolute -top-[6%] -bottom-[6%] left-0 right-0">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={current.src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: EASE }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Subtle bottom legibility gradient */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141311]/70 via-[#141311]/25 to-transparent pointer-events-none" />

          {/* Spatial Plate Navigation Bar */}
          <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
            <Link href={current.href} className="group text-[#FAF8F4]">
              <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#D4AD7D]">
                Plate {current.index} · {current.location}
              </span>
              <span className="mt-1 block font-serif text-xl md:text-2xl group-hover:text-[#D4AD7D] transition-colors">
                {current.title}
              </span>
            </Link>

            <div className="flex items-center gap-2">
              {PLATES.map((plate, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={plate.index}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Show Plate ${plate.index}: ${plate.title}`}
                    className={`px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                      isActive
                        ? "bg-[#FAF8F4] text-[#141311]"
                        : "bg-[#141311]/60 text-[#FAF8F4]/80 hover:bg-[#141311]/90 backdrop-blur-xs"
                    }`}
                  >
                    {plate.index}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
