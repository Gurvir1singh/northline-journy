"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    index: "01",
    label: "Climate Conditioning",
    headline: "Kiln-acclimatized to Alberta’s 20% winter air.",
    detail: "Every solid hardwood lift rests in our climate-controlled Southeast Calgary shop until moisture stabilizes at 6–7%.",
    image: "/images/workshop-tools.jpg",
    alt: "Traditional woodworking hand plane, square, and kiln-dried timber",
  },
  {
    index: "02",
    label: "Flitch Matching",
    headline: "Continuous grain sequenced across every seam.",
    detail: "Drawers and tall doors are cut in sequential order from the same timber flitch so the grain flows uninterrupted.",
    image: "/images/kitchen-7214158.jpg",
    alt: "Book-matched walnut architectural wall paneling and sleek kitchen cabinetry",
  },
  {
    index: "03",
    label: "Site Scribed",
    headline: "Fitted by our own makers within 0.5 millimetres.",
    detail: "Zero third-party installers. The cabinetmakers who built your millwork scribe every filler cleanly to your walls.",
    image: "/images/kitchen-oak-3.jpg",
    alt: "Minimalist custom Calgary kitchen with precision shadow-gap cabinetry",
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
      className="relative h-[100svh] w-full bg-[#141311] text-[#FAF8F4] overflow-hidden"
      aria-label="Craft Storytelling Sequence"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 h-full py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        {/* Clean Left Narrative Column — Always 100% Legible */}
        <div className="lg:col-span-5 flex items-stretch gap-6 md:gap-8">
          <div className="relative w-[1px] bg-white/15 shrink-0 my-2">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleY(0.1)" }}
              className="w-full h-full bg-[#D4AD7D] origin-top"
            />
          </div>

          <div className="flex flex-col justify-between py-2">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#D4AD7D]">
              Chapter {current.index} / 03 — {current.label}
            </span>

            <div className="mt-6">
              <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#FAF8F4]">
                {current.headline}
              </h2>
            </div>

            <div className="mt-10 flex items-center gap-6 font-mono text-[11px] tracking-[0.16em]">
              {CHAPTERS.map((ch, idx) => (
                <span
                  key={ch.index}
                  className={`transition-colors duration-300 ${
                    idx === activeIndex ? "text-[#FAF8F4]" : "text-[#6B655D]"
                  }`}
                >
                  {ch.index}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Wiping Image Stage */}
        <div className="lg:col-span-7 relative h-[46vh] lg:h-[70vh] w-full overflow-hidden border border-white/10">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/40 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
