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
    title: "We Visit & Measure",
    caption: "We come to your home and measure your space.",
    image: "/images/kitchen-7214158.jpg",
  },
  {
    step: "02",
    title: "Pick Your Look",
    caption: "You see 3D drawings and touch real wood samples.",
    image: "/images/hero-dining-wood.jpg",
  },
  {
    step: "03",
    title: "We Build It",
    caption: "We make every cabinet in our Calgary woodshop.",
    image: "/images/workshop-tools.jpg",
  },
  {
    step: "04",
    title: "We Put It In",
    caption: "Our team installs it cleanly and checks every door.",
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
    <section ref={sectionRef} id="process" className="py-20 md:py-28 bg-[#F3F6F0] hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <FadeRise className="pb-10">
          <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#5C7A52]">
            How It Works
          </span>
          <h2 className="mt-2 text-3xl md:text-5xl font-semibold tracking-[-0.025em] text-[#121C16]">
            Four easy steps from idea to kitchen.
          </h2>
        </FadeRise>

        {/* Scroll-Drawn Pistachio Progress Line */}
        <div className="w-full h-[2px] bg-[#121C16]/12 overflow-hidden mb-10">
          <div ref={lineRef} className="w-full h-full bg-[#5C7A52] origin-left" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VISUAL_STEPS.map((item, idx) => (
            <FadeRise
              key={item.step}
              delay={idx * 0.06}
              className="bg-white rounded-sm hairline-all overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-[#E6EDE0]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 rounded-sm text-xs font-semibold text-[#121C16]">
                  {item.step}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#121C16]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#425247]">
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
