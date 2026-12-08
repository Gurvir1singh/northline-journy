"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FadeRise } from "./MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const VISUAL_STEPS = [
  {
    step: "01",
    title: "Laser Site Measure",
    timing: "Week 01",
    caption: "Millimetre scanning at your Calgary home.",
    image: "/images/kitchen-7214158.jpg",
  },
  {
    step: "02",
    title: "3D CAD & Samples",
    timing: "Weeks 02–03",
    caption: "Full elevations and real wood boards.",
    image: "/images/hero-dining-wood.jpg",
  },
  {
    step: "03",
    title: "SE Calgary Milling",
    timing: "Weeks 04–09",
    caption: "CNC precision, dovetails & 2K spray.",
    image: "/images/workshop-tools.jpg",
  },
  {
    step: "04",
    title: "Scribed Installation",
    timing: "Week 10",
    caption: "Installed & tuned by our own makers.",
    image: "/images/kitchen-hamptons.jpg",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="process" className="py-20 md:py-28 bg-[#F5F2EC] hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <FadeRise className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E653E]">
              How We Work
            </span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#141311]">
              Four steps from scan to fit.
            </h2>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6B655D]">
            10-Week SE Calgary Build
          </span>
        </FadeRise>

        {/* Scroll-Drawn Progress Line */}
        <div className="w-full h-[1px] bg-[#141311]/12 overflow-hidden mb-10">
          <div ref={lineRef} className="w-full h-full bg-[#8E653E] origin-left" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VISUAL_STEPS.map((item, idx) => (
            <FadeRise
              key={item.step}
              delay={idx * 0.06}
              className="bg-[#FAF8F4] hairline-all overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-[#EAE4D8]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#FAF8F4]/92 font-mono text-[10px] tracking-[0.16em] text-[#141311]">
                  {item.step} · {item.timing}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl font-medium text-[#141311]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#534E47]">
                  {item.caption}
                </p>
              </div>
            </FadeRise>
          ))}
        </div>
      </div>
    </section>
  );
}
