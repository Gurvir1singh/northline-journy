"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

export function AboutStudio() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#F5F2EC] hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual-First 3-Image Architectural Mosaic */}
          <FadeRise className="lg:col-span-7 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 relative min-h-[340px] md:min-h-[460px] overflow-hidden hairline-all bg-[#EAE4D8]">
              <Image
                src="/images/kitchen-jeremy.jpg"
                alt="Timber-framed Calgary kitchen and custom birch island"
                fill
                sizes="(max-width: 1024px) 60vw, 38vw"
                className="object-cover"
              />
            </div>

            <div className="col-span-5 grid grid-rows-2 gap-4">
              <div className="relative min-h-[160px] overflow-hidden hairline-all bg-[#EAE4D8]">
                <Image
                  src="/images/kitchen-modern-wood.jpg"
                  alt="Vertical white oak slat wall and solid timber millwork"
                  fill
                  sizes="(max-width: 1024px) 40vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="relative min-h-[160px] overflow-hidden hairline-all bg-[#EAE4D8]">
                <Image
                  src="/images/workshop-plane.jpg"
                  alt="Traditional wooden rabbet plane from the joinery studio"
                  fill
                  sizes="(max-width: 1024px) 40vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeRise>

          {/* Concise Minimal Copy + Visual Stat Strip */}
          <FadeRise delay={0.08} className="lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E653E]">
              About Northline Joinery
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[#141311]">
              Crafted in Calgary. Built for architecture.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#534E47]">
              Every kitchen island, pantry, and mudroom locker is milled, spray-finished, and pre-fitted inside our Southeast Calgary shop.
            </p>

            <div className="mt-8 pt-7 hairline-t grid grid-cols-3 gap-4">
              <div>
                <div className="font-serif text-3xl text-[#141311]">100%</div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6B655D]">
                  In-House Build
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl text-[#141311]">0.5 mm</div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6B655D]">
                  Tolerance
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl text-[#141311]">10 wk</div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6B655D]">
                  Turnaround
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="#inquire"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141311] text-[#FAF8F4] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#8E653E] transition-colors duration-300"
              >
                Visit SE Calgary Shop
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeRise>
        </div>
      </div>
    </section>
  );
}
