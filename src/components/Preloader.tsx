"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
        },
      });

      tl.to(titleRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
      })
        .to(
          obj,
          {
            val: 100,
            duration: 1.15,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(Math.round(obj.val)).padStart(3, "0");
              }
            },
          },
          0.1
        )
        .to(
          lineRef.current,
          {
            scaleX: 1,
            duration: 1.15,
            ease: "power3.inOut",
          },
          0.1
        )
        .to(
          [titleRef.current, counterRef.current],
          {
            y: -16,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
          },
          "+=0.12"
        )
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.9,
            ease: "power4.inOut",
          },
          "-=0.15"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-[#141311] text-[#FAF8F4] flex flex-col justify-between p-6 md:p-12 select-none"
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-[#8E877E]">
        <span>Northline Joinery</span>
        <span>Calgary, AB</span>
      </div>

      <div className="max-w-xl w-full mx-auto">
        <div ref={titleRef} className="opacity-0 translate-y-4 text-center mb-6">
          <span className="font-serif text-3xl md:text-5xl tracking-[-0.02em] text-[#FAF8F4]">
            Measured to <em className="italic text-[#D4AD7D]">0.5 mm</em>
          </span>
        </div>

        <div className="w-full h-[1px] bg-white/15 overflow-hidden">
          <div
            ref={lineRef}
            style={{ transform: "scaleX(0)" }}
            className="w-full h-full bg-[#D4AD7D] origin-left"
          />
        </div>
      </div>

      <div className="flex items-end justify-between font-mono text-xs tracking-[0.18em] text-[#8E877E]">
        <span>CALIBRATING ARCHIVE</span>
        <span ref={counterRef} className="text-2xl md:text-3xl text-[#FAF8F4] tabular-nums">
          000
        </span>
      </div>
    </div>
  );
}
