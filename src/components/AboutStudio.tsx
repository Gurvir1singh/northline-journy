"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

export function AboutStudio() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#F3F6F0] hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* 3-Image Woodshop & Kitchen Collage */}
          <FadeRise className="lg:col-span-7 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 relative min-h-[340px] md:min-h-[460px] overflow-hidden rounded-sm hairline-all bg-[#E6EDE0]">
              <Image
                src="/images/kitchen-jeremy.jpg"
                alt="Custom birch kitchen and wood dining table"
                fill
                sizes="(max-width: 1024px) 60vw, 38vw"
                className="object-cover"
              />
            </div>

            <div className="col-span-5 grid grid-rows-2 gap-4">
              <div className="relative min-h-[160px] overflow-hidden rounded-sm hairline-all bg-[#E6EDE0]">
                <Image
                  src="/images/kitchen-modern-wood.jpg"
                  alt="Custom wood slat wall and solid counter"
                  fill
                  sizes="(max-width: 1024px) 40vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="relative min-h-[160px] overflow-hidden rounded-sm hairline-all bg-[#E6EDE0]">
                <Image
                  src="/images/workshop-plane.jpg"
                  alt="Hand wood plane from our Calgary shop"
                  fill
                  sizes="(max-width: 1024px) 40vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeRise>

          {/* Simple, Easy-to-Read Copy */}
          <FadeRise delay={0.08} className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#5C7A52]">
              About Us
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#121C16]">
              Your local Calgary woodshop.
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#425247]">
              We build every kitchen, cabinet, and closet right here in Calgary. No cheap flat-pack boxes. Just solid wood, clean doors, and honest work from our team to your home.
            </p>

            <div className="mt-8 pt-7 hairline-t grid grid-cols-3 gap-4">
              <div>
                <div className="text-3xl font-semibold text-[#121C16]">100%</div>
                <div className="mt-1 text-xs font-medium text-[#425247]">
                  Built in Calgary
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-[#121C16]">Real</div>
                <div className="mt-1 text-xs font-medium text-[#425247]">
                  Solid Wood
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-[#121C16]">10 wk</div>
                <div className="mt-1 text-xs font-medium text-[#425247]">
                  Build Time
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="#inquire"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#121C16] text-white text-xs font-semibold tracking-[0.04em] rounded-sm hover:bg-[#5C7A52] transition-colors duration-300"
              >
                Visit Our Shop
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeRise>
        </div>
      </div>
    </section>
  );
}
