"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#inquire" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#F3F6F0]/95 backdrop-blur-md hairline-b"
          : "bg-[#F3F6F0]/80 backdrop-blur-xs"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-6 text-[#121C16]">
        <Link href="/" className="flex items-center gap-3">
          <svg
            viewBox="0 0 36 36"
            className="w-7 h-7 shrink-0"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="1.5" y="1.5" width="33" height="33" rx="4" stroke="#121C16" strokeWidth="1.4" />
            <path d="M11 26V10L25 26V10" stroke="#5C7A52" strokeWidth="2" strokeLinecap="square" />
          </svg>
          <span className="text-[19px] font-semibold tracking-[-0.02em]">
            Northline Joinery
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-[#425247] hover:text-[#121C16] transition-colors py-1 group"
            >
              {item.label}
              <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#5C7A52] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/#inquire"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.02em] bg-[#121C16] text-white rounded-sm hover:bg-[#5C7A52] transition-colors"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 border border-[#121C16]/20 text-[#121C16] rounded-sm"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-white text-[#121C16] hairline-t"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-xl font-medium text-[#121C16] py-1"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
