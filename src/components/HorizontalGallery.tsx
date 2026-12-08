"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { COMMISSIONS, type Commission } from "@/data/joinery";
import { CommissionDrawer } from "./CommissionDrawer";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Commission | null>(null);
  const [activeSlide, setActiveSlide] = useState(1);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 1200)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              COMMISSIONS.length,
              Math.max(1, Math.round(self.progress * (COMMISSIONS.length - 1)) + 1)
            );
            setActiveSlide(idx);
          },
        },
      });

      tl.to(
        track,
        {
          x: getScrollAmount,
          ease: "none",
        },
        0
      ).to(
        progressRef.current,
        {
          scaleX: 1,
          ease: "none",
        },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="work"
        className="relative h-[100svh] w-full bg-[#E6EDE0] text-[#121C16] overflow-hidden flex flex-col justify-between py-20 md:py-24"
        aria-label="Our Work"
      >
        <div className="max-w-[1380px] w-full mx-auto px-6 md:px-10 flex items-baseline justify-between gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#5C7A52]">
              Recent Calgary Projects
            </span>
            <h2 className="mt-1.5 text-3xl md:text-5xl font-semibold tracking-[-0.025em]">
              Our Work
            </h2>
          </div>

          <div className="text-sm font-semibold text-[#425247] tabular-nums">
            {String(activeSlide).padStart(2, "0")} / {String(COMMISSIONS.length).padStart(2, "0")}
          </div>
        </div>

        <div className="flex-1 flex items-center overflow-visible my-4">
          <div
            ref={trackRef}
            className="flex items-center gap-8 md:gap-12 pl-6 md:pl-[max(2.5rem,calc((100vw-1380px)/2+2.5rem))] pr-16 md:pr-28 will-change-transform"
          >
            {COMMISSIONS.map((item) => (
              <article
                key={item.slug}
                onClick={() => setSelected(item)}
                className="group cursor-pointer shrink-0 w-[82vw] sm:w-[62vw] md:w-[44vw] lg:w-[36vw] flex flex-col"
              >
                {/* Clean Photo — Top-Left Badge Removed */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm hairline-all bg-white">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 82vw, 38vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-3.5 right-3.5 w-9 h-9 bg-[#121C16] text-white rounded-sm flex items-center justify-center opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="pt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-xl md:text-2xl font-semibold tracking-[-0.015em] text-[#121C16] group-hover:text-[#5C7A52] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs font-medium text-[#425247] shrink-0">
                    {item.neighborhood}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="max-w-[1380px] w-full mx-auto px-6 md:px-10">
          <div className="w-full h-[2px] bg-[#121C16]/12 overflow-hidden">
            <div
              ref={progressRef}
              style={{ transform: "scaleX(0)" }}
              className="w-full h-full bg-[#5C7A52] origin-left"
            />
          </div>
        </div>
      </section>

      <CommissionDrawer commission={selected} onClose={() => setSelected(null)} />
    </>
  );
}
