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
            className="fixed inset-0 bg-[#121C16]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto shadow-2xl flex flex-col"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-8 h-16 bg-white/95 backdrop-blur-md hairline-b">
              <span className="text-xs font-semibold text-[#5C7A52]">
                {commission.neighborhood}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#121C16] hover:bg-[#F3F6F0] rounded-sm transition-colors"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full shrink-0 bg-[#E6EDE0] group">
              <ElevationPlate
                plate={commission.plate}
                image={commission.image}
                alt={commission.title}
              />
            </div>

            <div className="p-6 md:p-10 flex-1 flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C7A52]">
                {commission.category}
              </span>

              <h3 className="mt-2 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-[#121C16]">
                {commission.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#425247]">
                {commission.narrative}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 hairline-t hairline-b">
                <div>
                  <div className="text-xs font-semibold text-[#5C7A52]">Wood &amp; Finish</div>
                  <div className="mt-1 text-sm font-medium text-[#121C16]">{commission.timber}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#5C7A52]">Door Style</div>
                  <div className="mt-1 text-sm font-medium text-[#121C16]">{commission.profile}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#5C7A52]">Hardware</div>
                  <div className="mt-1 text-sm font-medium text-[#121C16]">{commission.hardware}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#5C7A52]">Size</div>
                  <div className="mt-1 text-sm font-medium text-[#121C16]">{commission.dimensions}</div>
                </div>
              </div>

              <div className="mt-7">
                <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#425247] mb-3">
                  What We Built
                </div>
                <ul className="space-y-2">
                  {commission.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#121C16]">
                      <span className="text-[#5C7A52] font-bold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/work/${commission.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121C16] hover:text-[#5C7A52] transition-colors"
                >
                  Open Full Project Page
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/#inquire"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold bg-[#121C16] text-white rounded-sm hover:bg-[#5C7A52] transition-colors"
                >
                  Get a Quote Like This
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
