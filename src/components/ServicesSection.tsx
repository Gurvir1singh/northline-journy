"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

const SERVICES = [
  {
    num: "01",
    title: "Custom Kitchens",
    tag: "Inset · Micro-Shaker · Slab",
    image: "/images/kitchen-oak-3.jpg",
  },
  {
    num: "02",
    title: "Sculleries & Pantries",
    tag: "Hawa Pocket Doors · Brass",
    image: "/images/butler-pantry.jpg",
  },
  {
    num: "03",
    title: "Slat Walls & Built-Ins",
    tag: "Solid Oak Slats · Live Edge",
    image: "/images/kitchen-modern-wood.jpg",
  },
  {
    num: "04",
    title: "Spa Ensuite Vanities",
    tag: "Backlit Marble · Moisture Sealed",
    image: "/images/bath-marble-cabinet.jpg",
  },
  {
    num: "05",
    title: "Custom Suites & Closets",
    tag: "Solid Walnut · Dressing Rooms",
    image: "/images/bath-545012.jpg",
  },
  {
    num: "06",
    title: "In-House Milling & Planes",
    tag: "Laser Measure · Dovetails",
    image: "/images/workshop-plane.jpg",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAF8F4] hairline-t hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <FadeRise className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 hairline-b">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E653E]">
              What We Build
            </span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#141311]">
              Crafted for every room.
            </h2>
          </div>
          <Link
            href="#inquire"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#141311] hover:text-[#8E653E] transition-colors"
          >
            Request Estimate
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </FadeRise>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <FadeRise
              key={service.num}
              delay={(idx % 3) * 0.05}
              className="group bg-[#F5F2EC] hairline-all overflow-hidden flex flex-col"
            >
              <Link href="#inquire" className="block">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D8]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#FAF8F4]/92 font-mono text-[10px] tracking-[0.16em] text-[#141311]">
                    {service.num}
                  </span>
                </div>

                <div className="p-6 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#141311] group-hover:text-[#8E653E] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6B655D]">
                      {service.tag}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8E653E] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </FadeRise>
          ))}
        </div>
      </div>
    </section>
  );
}
