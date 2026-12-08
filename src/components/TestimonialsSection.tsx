"use client";

import { FadeRise } from "./MotionPrimitives";

const TESTIMONIALS = [
  {
    quote:
      "Every grain line across our 14-foot oak island runs continuously from drawer to drawer. The scribe fit against our 1920s plaster walls is dead tight.",
    author: "Claire & David M.",
    project: "Full Timber Kitchen",
    location: "Elbow Park, Calgary",
  },
  {
    quote:
      "As a custom infill builder in Calgary, reliability matters. Northline hit every schedule milestone and their site-scribed trim saved days of trade touch-ups.",
    author: "Marcus H., Project Lead",
    project: "Multi-Room Millwork Package",
    location: "Altadore, Calgary",
  },
  {
    quote:
      "Our spruce mudroom lockers and walnut hearth built-ins transformed how our family uses the main floor — zero warping through two dry Alberta winters.",
    author: "Sarah & Ben K.",
    project: "Mudroom & Living Built-Ins",
    location: "Springbank, Foothills AB",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-[#F5F2EC] hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <FadeRise className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 hairline-b">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E653E]">
              Client Perspectives
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#141311]">
              What Calgary homeowners &amp; builders say.
            </h2>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6B655D]">
            Verified Local Commissions
          </span>
        </FadeRise>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <FadeRise
              key={item.author}
              delay={idx * 0.08}
              className="bg-[#FAF8F4] hairline-all p-8 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#8E653E]">
                  / 0{idx + 1}
                </span>
                <blockquote className="mt-5 font-serif text-[22px] leading-[1.38] text-[#141311]">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-8 pt-5 hairline-t">
                <div className="text-sm font-medium text-[#141311]">{item.author}</div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6B655D]">
                  {item.project} · {item.location}
                </div>
              </div>
            </FadeRise>
          ))}
        </div>
      </div>
    </section>
  );
}
