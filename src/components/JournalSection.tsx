"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { FadeRise } from "./MotionPrimitives";

interface Article {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
}

const ARTICLES: Article[] = [
  {
    id: "chinook-humidity",
    tag: "Material Science",
    readTime: "4 Min Read",
    title: "How Dry Calgary Winters Affect Cabinet Doors — And How We Prevent Warping",
    excerpt:
      "Inside our Southeast Calgary moisture acclimatization process for quarter-sawn oak and solid walnut.",
    image: "/images/workshop-plane.jpg",
    body: [
      "During January cold snaps and Chinook swings in Southern Alberta, indoor relative humidity routinely dips below 20%. Unconditioned hardwood or unbalanced door cores expand and contract unevenly, leading to bowed pantry doors and tight drawer reveals.",
      "At Northline Joinery, every raw hardwood lift rests inside our climate-controlled Southeast Calgary facility until moisture equilibrium reaches 6–7%. For tall full-height doors, we pair rift-cut or quarter-sawn faces with balanced 9-ply Baltic birch or moisture-resistant HDF cores.",
      "We also mill recessed adjustable tension channels into doors exceeding 84 inches tall, ensuring your 1.5 mm shadow gaps stay dead straight through decades of Alberta seasons.",
    ],
  },
  {
    id: "door-profiles",
    tag: "Kitchen Architecture",
    readTime: "5 Min Read",
    title: "Inset vs. Micro-Reveal Slab: Choosing the Right Cabinet Profile",
    excerpt:
      "Comparing beaded inset face frames, 3 mm micro-shakers, and seamless slab fronts across Calgary infills.",
    image: "/images/kitchen-hamptons.jpg",
    body: [
      "Cabinet door geometry sets the entire architectural tone of a kitchen. Traditional character homes in Elbow Park or Mount Royal often sing with beaded inset cabinetry, where every door sits flush inside a solid hardwood frame with crisp 1/16-inch perimeter reveals.",
      "For contemporary inner-city infills, full-overlay micro-reveal slabs paired with book-matched wood veneers or catalyzed 2K matte lacquer create calm horizontal continuity across wide island runs.",
      "During your design sign-off, we bring full-scale physical door samples to your home so you can feel edge profiles and check finishes in your room’s actual daylight.",
    ],
  },
  {
    id: "mudroom-storage",
    tag: "Space Planning",
    readTime: "3 Min Read",
    title: "Designing a Four-Season Calgary Mudroom Built for Ski Boots & Snow",
    excerpt:
      "Smart ventilation, marine-grade conversion finishes, and durable bench joinery for busy family entries.",
    image: "/images/kitchen-modern-wood.jpg",
    body: [
      "A Calgary mudroom works harder than almost any other room in the house. Melting road salt, wet hockey gear, and heavy winter parkas quickly destroy standard melamine boxes and soft painted MDF.",
      "We build mudroom locker bays from moisture-resistant HDF coated in catalyzed Italian 2K matte polyurethane, anchored by a 2-inch solid quarter-sawn white oak bench slab that shrugs off buckles and daily traffic.",
      "Beneath the bench, perforated toe-kick ventilation and heavy-duty 150 lb Blum undermount drawers keep winter boots dry, hidden, and organized year-round.",
    ],
  },
];

export function JournalSection() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  return (
    <section id="journal" className="py-24 md:py-32 bg-[#FAF8F4] hairline-b">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <FadeRise className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 hairline-b">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E653E]">
              Insights &amp; Guides
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-medium tracking-[-0.02em] text-[#141311]">
              Notes from the Calgary shop.
            </h2>
          </div>
          <p className="text-sm text-[#534E47] max-w-sm leading-relaxed">
            Practical guides on timber movement, hardware longevity, and planning custom renovations in Southern Alberta.
          </p>
        </FadeRise>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((post, idx) => (
            <FadeRise
              key={post.id}
              delay={idx * 0.08}
              className="group cursor-pointer flex flex-col"
            >
              <article onClick={() => setActiveArticle(post)} className="flex flex-col h-full">
                <div className="relative aspect-[16/10] w-full overflow-hidden hairline-all bg-[#EAE4D8]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="pt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-[#8E653E]">
                  <span>{post.tag}</span>
                  <span className="text-[#6B655D]">{post.readTime}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl font-medium leading-snug text-[#141311] group-hover:text-[#8E653E] transition-colors flex-1">
                  {post.title}
                </h3>

                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#141311] group-hover:text-[#8E653E]">
                  Read Note
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </article>
            </FadeRise>
          ))}
        </div>
      </div>

      {/* Clean Article Reading Drawer */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-[#141311]/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl bg-[#FAF8F4] h-full overflow-y-auto shadow-2xl flex flex-col"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-8 h-16 bg-[#FAF8F4]/95 backdrop-blur-md hairline-b">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8E653E]">
                  {activeArticle.tag} · {activeArticle.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="p-2 text-[#141311] hover:bg-[#EFEAE0] transition-colors"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full shrink-0 bg-[#EAE4D8]">
                <Image
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  fill
                  sizes="600px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 md:p-10 space-y-5">
                <h3 className="font-serif text-3xl font-medium leading-tight text-[#141311]">
                  {activeArticle.title}
                </h3>
                {activeArticle.body.map((para, i) => (
                  <p key={i} className="text-[15px] leading-[1.75] text-[#433F39]">
                    {para}
                  </p>
                ))}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
