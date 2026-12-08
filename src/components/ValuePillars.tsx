"use client";

import { Compass, Layers, ShieldCheck, Trees } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

const PILLARS = [
  {
    icon: Compass,
    title: "Made to Fit",
    copy: "Measured in your home so every piece fits tight.",
  },
  {
    icon: ShieldCheck,
    title: "We Install It",
    copy: "Our own Calgary team puts everything in.",
  },
  {
    icon: Trees,
    title: "Built for Winter",
    copy: "Wood dried to stay flat in cold, dry air.",
  },
  {
    icon: Layers,
    title: "Smooth Hardware",
    copy: "Strong drawers and doors built to last.",
  },
];

export function ValuePillars() {
  return (
    <section className="bg-white hairline-b py-12 md:py-14" aria-label="Why choose Northline">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <FadeRise key={pillar.title} delay={idx * 0.05} className="flex items-start gap-3.5">
                <Icon className="w-5 h-5 text-[#5C7A52] shrink-0 mt-1" strokeWidth={1.75} />
                <div>
                  <h2 className="text-lg md:text-xl font-semibold text-[#121C16]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#425247]">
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
