import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#121C16] text-white pt-20 pb-0 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="text-2xl font-semibold tracking-[-0.02em]">
              Northline Joinery
            </p>
            <p className="mt-4 text-sm text-[#B6C4B9] max-w-sm leading-relaxed">
              We design, build, and install custom kitchens, cabinets, and wood storage right here in Calgary, Alberta.
            </p>
            <p className="mt-5 text-xs font-semibold tracking-[0.06em] uppercase text-[#B8CCA9]">
              Calgary, Alberta
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#B8CCA9] mb-4">
              Menu
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D2DDD0]">
              <li><Link href="/#about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/#work" className="hover:text-white transition-colors">Our Work</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/#process" className="hover:text-white transition-colors">Process</Link></li>
              <li><Link href="/#inquire" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#B8CCA9] mb-4">
              Areas We Serve
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D2DDD0]">
              <li>Mount Royal &amp; Elbow Park</li>
              <li>Altadore &amp; Briar Hill</li>
              <li>Springbank &amp; Bearspaw</li>
              <li>Cochrane, Okotoks &amp; Canmore</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#B8CCA9] mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D2DDD0]">
              <li>(403) 555-0194</li>
              <li>hello@northlinejoinery.ca</li>
              <li>Calgary, AB</li>
              <li>Mon–Fri · 8:00–4:30</li>
            </ul>
          </div>
        </div>

        {/* Copyright Left & Designed by MoreLogical Directly Opposite */}
        <div className="py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B6C4B9]">
          <span>&copy; 2026 Northline Joinery Ltd. All rights reserved.</span>
          <span className="font-medium text-[#E6EDE0]">Designed by MoreLogical</span>
        </div>
      </div>

      {/* Giant Full-Width Brand Wordmark at End of Footer */}
      <div className="w-full pt-4 pb-2 select-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1200 185" className="w-full h-auto block">
          <text
            x="50%"
            y="162"
            textAnchor="middle"
            fill="#B8CCA9"
            fillOpacity="0.16"
            fontFamily="var(--font-instrument), sans-serif"
            fontWeight="700"
            fontSize="195"
            letterSpacing="-6"
          >
            NORTHLINE
          </text>
        </svg>
      </div>
    </footer>
  );
}
