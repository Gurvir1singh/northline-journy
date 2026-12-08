"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

const SERVICES = [
  {
    title: "Custom Kitchens",
    tag: "Cabinets, islands & tall pantries",
    image: "/images/kitchen-oak-3.jpg",
  },
  {
    title: "Pantries & Coffee Bars",
    tag: "Hidden doors & open wood shelves",
    image: "/images/butler-pantry.jpg",
  },
  {
    title: "Wood Slat & Feature Walls",
    tag: "Warm wood panels & shelving",
    image: "/images/kitchen-modern-wood.jpg",
  },
  {
    title: "Bathroom Vanities",
    tag: "Waterproof wood & stone sinks",
    image: "/images/bath-marble-cabinet.jpg",
  },
  {
    title: "Closets & Bedroom Storage",
    tag: "Custom dressers & wardrobes",
    image: "/images/bath-545012.jpg",
  },
  {
    title: "Custom Woodwork",
    tag: "Built by hand in Calgary",
    image: "/images/workshop-plane.jpg",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white hairline-t hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <FadeRise className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 hairline-b">
          <div>
            <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#5C7A52]">
              What We Build
            </span>
            <h2 className="mt-2 text-3xl md:text-5xl font-semibold tracking-[-0.025em] text-[#121C16]">
              Made for every room in your home.
            </h2>
          </div>
          <Link
            href="#inquire"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121C16] hover:text-[#5C7A52] transition-colors"
          >
            Get a Free Quote
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </FadeRise>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <FadeRise
              key={service.title}
              delay={(idx % 3) * 0.05}
              className="group bg-[#F3F6F0] rounded-sm hairline-all overflow-hidden flex flex-col"
            >
              <Link href="#inquire" className="block">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6EDE0]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-6 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[#121C16] group-hover:text-[#5C7A52] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#425247]">
                      {service.tag}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#5C7A52] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </FadeRise>
          ))}
        </div>
      </div>
    </section>
  );
}
