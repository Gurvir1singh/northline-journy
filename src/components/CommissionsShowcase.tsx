"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMMISSIONS, type Commission, type ProjectCategory } from "@/data/joinery";
import { ElevationPlate } from "./ElevationPlate";
import { CommissionDrawer } from "./CommissionDrawer";

const CATEGORIES: ProjectCategory[] = ["All", "Kitchens", "Built-Ins", "Vanities"];

export function CommissionsShowcase() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<Commission | null>(null);

  const visible =
    filter === "All"
      ? COMMISSIONS
      : COMMISSIONS.filter((item) => item.category === filter);

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 hairline-b">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8E653E]">
              01 / Selected Commissions
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-6xl font-medium tracking-[-0.02em] leading-[1.03] text-[#141311]">
              Crafted across <em className="italic text-[#8E653E]">Calgary</em>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter projects by typology"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                    active ? "text-[#F5F2EC]" : "text-[#6B655D] hover:text-[#141311]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="commission-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#141311] -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {visible.map((item, idx) => (
            <motion.article
              key={item.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.65,
                delay: (idx % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setSelected(item)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden hairline-all bg-[#EFEAE0]">
                <ElevationPlate
                  plate={item.plate}
                  image={item.image}
                  alt={item.title}
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#FAF8F4]/92 backdrop-blur-xs font-mono text-[10px] tracking-[0.16em] uppercase text-[#141311]">
                  {item.index} · {item.category}
                </div>
                <div className="absolute bottom-4 right-4 w-10 h-10 bg-[#141311] text-[#F5F2EC] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div className="pt-5 flex items-baseline justify-between gap-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6B655D]">
                <span>{item.neighborhood}</span>
                <span>{item.timber}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl md:text-3xl font-medium tracking-[-0.01em] text-[#141311] group-hover:text-[#8E653E] transition-colors">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#534E47] max-w-xl">
                {item.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </div>

      <CommissionDrawer commission={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
