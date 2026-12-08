import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#141311] text-[#F5F2EC] pt-20 pb-12">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl font-medium tracking-[-0.01em]">
              Northline Joinery
            </p>
            <p className="mt-4 text-sm text-[#A59F95] max-w-sm leading-relaxed">
              Architectural kitchens, bespoke cabinetry, and climate-stabilized millwork designed and milled in Southeast Calgary, Alberta.
            </p>
            <p className="mt-6 font-mono text-[11px] tracking-[0.16em] uppercase text-[#B89163]">
              Calgary, Alberta
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E877E] mb-4">
              Index
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8C2B8]">
              <li><Link href="/#work" className="hover:text-white transition-colors">Selected Work</Link></li>
              <li><Link href="/#materials" className="hover:text-white transition-colors">Timber Library</Link></li>
              <li><Link href="/#method" className="hover:text-white transition-colors">Methodology</Link></li>
              <li><Link href="/#inquire" className="hover:text-white transition-colors">Consultation</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E877E] mb-4">
              Commissions
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8C2B8]">
              <li>Mount Royal &amp; Elbow Park</li>
              <li>Altadore &amp; Briar Hill</li>
              <li>Springbank &amp; Bearspaw</li>
              <li>Cochrane, Okotoks &amp; Canmore</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E877E] mb-4">
              Studio
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8C2B8]">
              <li>(403) 555-0194</li>
              <li>hello@northlinejoinery.ca</li>
              <li>Calgary, AB</li>
              <li>Mon–Fri · 08:00–16:30</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E877E] font-mono tracking-[0.06em]">
          <span>&copy; 2026 NORTHLINE JOINERY LTD. — NEXT.JS ARCHITECTURAL CONCEPT</span>
          <span>CUSTOM KITCHENS · CABINETRY · ARCHITECTURAL MILLWORK</span>
        </div>
      </div>
    </footer>
  );
}
