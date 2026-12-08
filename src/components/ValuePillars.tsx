"use client";

import { Compass, Layers, ShieldCheck, Trees } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

const PILLARS = [
  {
    icon: Compass,
    title: "0.5 mm Precision",
    copy: "Laser-measured & scribed on site.",
  },
  {
    icon: ShieldCheck,
    title: "Maker Installed",
    copy: "Built & fitted by our Calgary team.",
  },
  {
    icon: Trees,
    title: "Alberta Acclimatized",
    copy: "6–7% moisture for dry Chinook winters.",
  },
  {
    icon: Layers,
    title: "Heirloom Hardware",
    copy: "Dovetail hardwood & lifetime Blum.",
  },
];

export function ValuePillars() {
  return (
    <section className="bg-[#FAF8F4] hairline-b py-10 md:py-12" aria-label="Core studio pillars">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <FadeRise key={pillar.title} delay={idx * 0.05} className="flex items-start gap-3.5">
                <Icon className="w-5 h-5 text-[#8E653E] shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <h2 className="font-serif text-xl md:text-2xl font-medium text-[#141311]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-xs md:text-sm text-[#6B655D]">
                    {pillar.copy}
                  </p>
                </div>
              </FadeRise>
            );
          })}
        </div>
      </div>
    </section>
  );
}
