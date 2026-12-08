"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { Commission } from "@/data/joinery";
import { ElevationPlate } from "./ElevationPlate";

interface CommissionDrawerProps {
  commission: Commission | null;
  onClose: () => void;
}

export function CommissionDrawer({ commission, onClose }: CommissionDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (commission) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [commission, onClose]);

  return (
    <AnimatePresence>
      {commission && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141311]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF8F4] h-full overflow-y-auto shadow-2xl flex flex-col"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-8 h-16 bg-[#FAF8F4]/95 backdrop-blur-md hairline-b">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6B655D]">
                Dossier {commission.index} · {commission.neighborhood}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#141311] hover:bg-[#EFEAE0] transition-colors"
                aria-label="Close commission dossier"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full shrink-0 bg-[#EAE4D8] group">
              <ElevationPlate
                plate={commission.plate}
                image={commission.image}
                alt={commission.title}
              />
            </div>

            <div className="p-6 md:p-10 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.16em] uppercase text-[#8E653E]">
                <span>{commission.category}</span>
                <span>{commission.year}</span>
              </div>

              <h3 className="mt-3 font-serif text-3xl md:text-4xl font-medium tracking-[-0.01em] text-[#141311]">
                {commission.title}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#534E47]">
                {commission.narrative}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 hairline-t hairline-b">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                    Timber &amp; Finish
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141311]">
                    {commission.timber}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                    Profile &amp; Reveal
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141311]">
                    {commission.profile}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                    Hardware System
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141311]">
                    {commission.hardware}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                    Dimensions
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141311]">
                    {commission.dimensions}
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6B655D] mb-3">
                  Scope Deliverables
                </div>
                <ul className="space-y-2">
                  {commission.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#433F39]"
                    >
                      <span className="font-mono text-[11px] text-[#8E653E] mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/work/${commission.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] uppercase text-[#141311] hover:text-[#8E653E] transition-colors"
                >
                  Open Full Case Study
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/#inquire"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase bg-[#141311] text-[#F5F2EC] hover:bg-[#8E653E] transition-colors"
                >
                  Commission Similar
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
