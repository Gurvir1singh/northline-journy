"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollScrubTextProps {
  text: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "blockquote";
  dimOpacity?: number;
}

/**
 * Illuminates copy word-by-word tied to scroll position so the reader
 * naturally focuses on one phrase at a time.
 */
export function ScrollScrubText({
  text,
  className = "",
  as: Tag = "p",
  dimOpacity = 0.18,
}: ScrollScrubTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const wordEls = el.querySelectorAll(".rt-word");
      gsap.fromTo(
        wordEls,
        { opacity: dimOpacity, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            end: "bottom 52%",
            scrub: 0.6,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [dimOpacity, text]);

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="rt-word inline-block mr-[0.28em] will-change-transform">
          {word}
        </span>
      ))}
    </Tag>
  );
}

interface MaskedWordsRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  triggerOnScroll?: boolean;
}

/**
 * Staggered masked word reveal so headings enter line-by-line without clutter.
 */
export function MaskedWordsReveal({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0,
  triggerOnScroll = true,
}: MaskedWordsRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const innerEls = el.querySelectorAll(".mw-inner");
      gsap.fromTo(
        innerEls,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.045,
          delay,
          ease: "power3.out",
          ...(triggerOnScroll
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }
            : {}),
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, text, triggerOnScroll]);

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <span className="mw-inner inline-block will-change-transform">{word}</span>
        </span>
      ))}
    </Tag>
  );
}
