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
    title: "White Oak Kitchen & Limestone Island",
    src: "/images/showroom-faura.jpg",
    alt: "Custom white oak cabinets and curved stone island",
    href: "/work/elbow-park-timber-kitchen",
  },
  {
    index: "02",
    title: "Oak Living Room & Fireplace Wall",
    src: "/images/hero-faura-main.jpg",
    alt: "Custom oak shelves and stone fireplace wall",
    href: "/work/mount-royal-walnut-kitchen",
  },
  {
    index: "03",
    title: "Custom Bedroom Closets & Vanity",
    src: "/images/hero-faura-01.jpg",
    alt: "Custom bedroom shelving and built-in vanity",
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
      className="relative min-h-[100svh] pt-24 pb-10 md:pt-28 md:pb-14 bg-[#F3F6F0] flex flex-col justify-between hairline-b"
      aria-label="Northline Joinery Hero"
    >
      <div className="max-w-[1380px] w-full mx-auto px-6 md:px-10 flex-1 flex flex-col justify-between gap-8">
        {/* Clean Top Row — Zero Extra Clutter */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-4 md:pt-6"
        >
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#5C7A52] mb-4">
              <span className="w-5 h-[2px] bg-[#5C7A52]" />
              Calgary, Alberta
            </span>
            <h1 className="text-[clamp(2.75rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#121C16]">
              Custom kitchens, <span className="text-[#5C7A52]">made right.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
            <p className="text-[15px] leading-relaxed text-[#425247] lg:text-right max-w-sm">
              We build custom kitchens, cabinets, and wood storage for homes across Calgary.
            </p>
            <Link
              href="#inquire"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#121C16] text-white text-xs font-semibold tracking-[0.04em] rounded-sm hover:bg-[#5C7A52] transition-colors duration-300"
            >
              Get a Free Quote
              <ArrowDownRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Full-Width Visual Frame */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="relative h-[50vh] min-h-[380px] md:h-[58vh] w-full overflow-hidden rounded-sm hairline-all bg-[#E6EDE0]"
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

          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121C16]/75 via-[#121C16]/25 to-transparent pointer-events-none" />

          <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
            <Link href={current.href} className="group text-white">
              <span className="block text-xl md:text-2xl font-medium group-hover:text-[#B8CCA9] transition-colors">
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
                    aria-label={`Show photo ${plate.index}: ${plate.title}`}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${
                      isActive
                        ? "bg-[#E6EDE0] text-[#121C16]"
                        : "bg-[#121C16]/65 text-white/85 hover:bg-[#121C16] backdrop-blur-xs"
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
