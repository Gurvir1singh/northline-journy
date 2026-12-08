import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COMMISSIONS } from "@/data/joinery";
import { ElevationPlate } from "@/components/ElevationPlate";

export function generateStaticParams() {
  return COMMISSIONS.map((c) => ({ slug: c.slug }));
}

export default async function CommissionCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = COMMISSIONS.findIndex((c) => c.slug === slug);
  if (idx === -1) notFound();

  const commission = COMMISSIONS[idx];
  const nextCommission = COMMISSIONS[(idx + 1) % COMMISSIONS.length];

  return (
    <article className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#6B655D] hover:text-[#141311] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Selected Work
        </Link>

        <div className="mt-10 pb-12 hairline-b grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E653E]">
              Dossier {commission.index} · {commission.neighborhood} · {commission.year}
            </span>
            <h1 className="mt-4 font-serif text-4xl md:text-6xl font-medium tracking-[-0.02em] leading-[1.03] text-[#141311]">
              {commission.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] leading-relaxed text-[#534E47]">
              {commission.summary}
            </p>
          </div>
        </div>

        <div className="mt-12 aspect-[16/10] w-full overflow-hidden hairline-all bg-[#EFEAE0] group">
          <ElevationPlate
            plate={commission.plate}
            image={commission.image}
            alt={commission.title}
            priority
          />
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 hairline-b">
          <div className="lg:col-span-6">
            <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E653E] mb-4">
              Architectural Brief &amp; Execution
            </h2>
            <p className="text-[16px] leading-[1.75] text-[#433F39]">
              {commission.narrative}
            </p>

            <div className="mt-10">
              <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6B655D] mb-4">
                Millwork Deliverables
              </h3>
              <ul className="space-y-3">
                {commission.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#141311]">
                    <span className="font-mono text-[#8E653E]">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="bg-[#FAF8F4] hairline-all p-8 space-y-6">
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E653E] pb-4 hairline-b">
                Technical Specification
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                  Timber &amp; Surface
                </div>
                <div className="mt-1 text-sm font-medium">{commission.timber}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                  Joinery Profile
                </div>
                <div className="mt-1 text-sm font-medium">{commission.profile}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                  Hardware System
                </div>
                <div className="mt-1 text-sm font-medium">{commission.hardware}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6B655D]">
                  Elevation Scale
                </div>
                <div className="mt-1 text-sm font-medium">{commission.dimensions}</div>
              </div>

              <div className="pt-4">
                <Link
                  href="/#inquire"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase bg-[#141311] text-[#F5F2EC] hover:bg-[#8E653E] transition-colors"
                >
                  Inquire About Similar Millwork
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 flex items-center justify-between gap-6">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6B655D]">
            Next Commission
          </span>
          <Link
            href={`/work/${nextCommission.slug}`}
            className="inline-flex items-center gap-3 font-serif text-2xl md:text-4xl text-[#141311] hover:text-[#8E653E] transition-colors"
          >
            <span>{nextCommission.title}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
