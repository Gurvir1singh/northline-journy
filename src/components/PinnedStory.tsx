"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    index: "01",
    headline: "Real wood ready for dry Calgary winters.",
    image: "/images/workshop-tools.jpg",
    alt: "Woodworking hand tools and lumber in Calgary",
  },
  {
    index: "02",
    headline: "Clean wood grain that matches from door to door.",
    image: "/images/kitchen-7214158.jpg",
    alt: "Smooth kitchen cabinets and walnut wall panels",
  },
  {
    index: "03",
    headline: "Built in our shop and fitted tight to your walls.",
    image: "/images/kitchen-oak-3.jpg",
    alt: "Custom minimalist kitchen cabinets",
  },
];

export function PinnedStory() {
  const containerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.set(mediaRefs.current[1], { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(mediaRefs.current[2], { clipPath: "inset(100% 0% 0% 0%)" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=190%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.36) setActiveIndex(0);
            else if (p < 0.72) setActiveIndex(1);
            else setActiveIndex(2);
          },
        },
      });

      tl.to(
        progressBarRef.current,
        {
          scaleY: 1,
          ease: "none",
          duration: 2,
        },
        0
      )
        .to(
          mediaRefs.current[1],
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.inOut",
            duration: 0.85,
          },
          0.25
        )
        .to(
          mediaRefs.current[2],
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.inOut",
            duration: 0.85,
          },
          1.1
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const current = CHAPTERS[activeIndex];

  return (
    <section
      ref={containerRef}
      id="studio"
      className="relative h-[100svh] w-full bg-[#121C16] text-white overflow-hidden"
      aria-label="How we build"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 h-full py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        {/* Clean Left Story Column — No Chapter Clutter */}
        <div className="lg:col-span-5 flex items-stretch gap-6 md:gap-8">
          <div className="relative w-[2px] bg-white/15 shrink-0 my-2">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleY(0.1)" }}
              className="w-full h-full bg-[#B8CCA9] origin-top"
            />
          </div>

          <div className="flex flex-col justify-between py-2">
            <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#B8CCA9]">
              Why It Lasts
            </span>

            <h2 className="mt-6 text-[clamp(2rem,3.8vw,3.35rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              {current.headline}
            </h2>

            <div className="mt-10 flex items-center gap-6 text-sm font-semibold">
              {CHAPTERS.map((ch, idx) => (
                <span
                  key={ch.index}
                  className={`transition-colors duration-300 ${
                    idx === activeIndex ? "text-[#B8CCA9]" : "text-[#546358]"
                  }`}
                >
                  {ch.index}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Wiping Image Stage */}
        <div className="lg:col-span-7 relative h-[46vh] lg:h-[70vh] w-full overflow-hidden rounded-sm border border-white/10">
          {CHAPTERS.map((ch, idx) => (
            <div
              key={ch.index}
              ref={(el) => {
                mediaRefs.current[idx] = el;
              }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={ch.image}
                alt={ch.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
