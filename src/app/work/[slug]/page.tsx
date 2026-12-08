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
    <article className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#F3F6F0]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#425247] hover:text-[#121C16] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Our Work
        </Link>

        <div className="mt-8 pb-10 hairline-b grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C7A52]">
              {commission.neighborhood}
            </span>
            <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-[-0.025em] leading-[1.03] text-[#121C16]">
              {commission.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] leading-relaxed text-[#425247]">
              {commission.summary}
            </p>
          </div>
        </div>

        <div className="mt-10 aspect-[16/10] w-full overflow-hidden rounded-sm hairline-all bg-[#E6EDE0] group">
          <ElevationPlate
            plate={commission.plate}
            image={commission.image}
            alt={commission.title}
            priority
          />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 hairline-b">
          <div className="lg:col-span-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C7A52] mb-4">
              How We Built It
            </h2>
            <p className="text-base leading-[1.75] text-[#121C16]">
              {commission.narrative}
            </p>

            <div className="mt-9">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#425247] mb-4">
                Included In This Project
              </h3>
              <ul className="space-y-3">
                {commission.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#121C16]">
                    <span className="text-[#5C7A52] font-bold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="bg-white rounded-sm hairline-all p-8 space-y-6">
              <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C7A52] pb-4 hairline-b">
                Project Details
              </div>
              <div>
                <div className="text-xs font-semibold text-[#425247]">Wood &amp; Finish</div>
                <div className="mt-1 text-sm font-semibold text-[#121C16]">{commission.timber}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#425247]">Door Style</div>
                <div className="mt-1 text-sm font-semibold text-[#121C16]">{commission.profile}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#425247]">Hardware</div>
                <div className="mt-1 text-sm font-semibold text-[#121C16]">{commission.hardware}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#425247]">Size</div>
                <div className="mt-1 text-sm font-semibold text-[#121C16]">{commission.dimensions}</div>
              </div>

              <div className="pt-4">
                <Link
                  href="/#inquire"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold bg-[#121C16] text-white rounded-sm hover:bg-[#5C7A52] transition-colors"
                >
                  Get a Quote Like This
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 flex items-center justify-between gap-6">
          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#425247]">
            Next Project
          </span>
          <Link
            href={`/work/${nextCommission.slug}`}
            className="inline-flex items-center gap-3 text-2xl md:text-4xl font-semibold text-[#121C16] hover:text-[#5C7A52] transition-colors"
          >
            <span>{nextCommission.title}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
