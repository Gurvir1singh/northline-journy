"use client";

import Image from "next/image";
import type { Commission } from "@/data/joinery";

interface ElevationPlateProps {
  plate: Commission["plate"];
  image?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ElevationPlate({
  plate,
  image,
  alt,
  className = "",
  priority = false,
}: ElevationPlateProps) {
  if (image) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#EAE4D8] ${className}`}>
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#EFEAE0] ${className}`}>
      {plate === "kitchen-oak" && <KitchenOakPlate />}
      {plate === "walnut-hearth" && <WalnutHearthPlate />}
      {plate === "mudroom-spruce" && <MudroomSprucePlate />}
      {plate === "ensuite-fluted" && <EnsuiteFlutedPlate />}
      {plate === "dovetail-study" && <DovetailStudyPlate />}
      {plate === "butler-pantry" && <KitchenOakPlate />}
    </div>
  );
}

function KitchenOakPlate() {
  return (
    <svg
      viewBox="0 0 1200 820"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      role="img"
      aria-label="Minimalist architectural elevation of rift-cut white oak kitchen and limestone island"
    >
      <defs>
        <linearGradient id="nl-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFEBE2" />
          <stop offset="100%" stopColor="#E4DDD0" />
        </linearGradient>
        <linearGradient id="nl-oak" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C8A57A" />
          <stop offset="55%" stopColor="#B48C5E" />
          <stop offset="100%" stopColor="#9A7246" />
        </linearGradient>
        <linearGradient id="nl-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F8F5EF" />
          <stop offset="100%" stopColor="#E7E0D3" />
        </linearGradient>
      </defs>
      <rect width="1200" height="820" fill="url(#nl-bg)" />
      <polygon points="0,0 520,0 860,820 140,820" fill="#FFFFFF" fillOpacity="0.22" />
      <rect x="0" y="675" width="1200" height="145" fill="#D4C4AC" />
      <line x1="0" y1="675" x2="1200" y2="675" stroke="#141311" strokeOpacity="0.16" strokeWidth="1" />

      {/* Architectural elevation frame */}
      <rect x="96" y="88" width="1008" height="587" fill="#F5F2EC" stroke="#141311" strokeOpacity="0.14" strokeWidth="1" />

      {/* Left full-height rift oak pantry */}
      <rect x="96" y="88" width="256" height="587" fill="url(#nl-oak)" stroke="#4C3822" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="224" y1="88" x2="224" y2="675" stroke="#4C3822" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="96" y1="452" x2="352" y2="452" stroke="#4C3822" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="212" y="310" width="3" height="80" fill="#D5B273" />
      <rect x="233" y="310" width="3" height="80" fill="#D5B273" />

      {/* Center limestone niche */}
      <rect x="352" y="88" width="496" height="364" fill="#F7F4ED" />
      <rect x="512" y="88" width="176" height="190" fill="#ECE6DA" stroke="#141311" strokeOpacity="0.12" />
      <rect x="352" y="355" width="496" height="12" fill="#9A7246" />
      <rect x="352" y="452" width="496" height="223" fill="url(#nl-oak)" stroke="#4C3822" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="352" y="438" width="496" height="16" fill="url(#nl-stone)" />

      {/* Right full-height oak appliance tower */}
      <rect x="848" y="88" width="256" height="587" fill="url(#nl-oak)" stroke="#4C3822" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="976" y1="88" x2="976" y2="675" stroke="#4C3822" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="964" y="310" width="3" height="80" fill="#D5B273" />
      <rect x="985" y="310" width="3" height="80" fill="#D5B273" />

      {/* Monolithic Limestone & Fluted White Oak Island */}
      <rect x="240" y="518" width="720" height="186" fill="url(#nl-oak)" stroke="#3D2B18" strokeOpacity="0.65" strokeWidth="1.2" />
      <g stroke="#6A4A29" strokeOpacity="0.45" strokeWidth="1.2">
        {Array.from({ length: 28 }).map((_, idx) => {
          const x = 264 + idx * 24;
          return <line key={x} x1={x} y1="546" x2={x} y2="704" />;
        })}
      </g>
      <rect x="224" y="498" width="752" height="36" fill="url(#nl-stone)" stroke="#C6BCAE" strokeWidth="1" />

      {/* Minimalist brass pendant stems */}
      <line x1="460" y1="0" x2="460" y2="178" stroke="#141311" strokeOpacity="0.45" strokeWidth="1.2" />
      <ellipse cx="460" cy="184" rx="28" ry="8" fill="#C49B5A" />
      <line x1="740" y1="0" x2="740" y2="178" stroke="#141311" strokeOpacity="0.45" strokeWidth="1.2" />
      <ellipse cx="740" cy="184" rx="28" ry="8" fill="#C49B5A" />

      {/* CAD Dimension Line */}
      <g stroke="#6B655D" strokeWidth="0.9" opacity="0.65" fontFamily="monospace" fontSize="12" fill="#6B655D">
        <line x1="96" y1="54" x2="1104" y2="54" />
        <line x1="96" y1="44" x2="96" y2="64" />
        <line x1="1104" y1="44" x2="1104" y2="64" />
        <text x="600" y="44" textAnchor="middle" letterSpacing="3">
          ELEVATION 01 — 18&apos;-6&quot; RIFT WHITE OAK &amp; LIMESTONE
        </text>
      </g>
    </svg>
  );
}

function WalnutHearthPlate() {
  return (
    <svg
      viewBox="0 0 960 720"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      role="img"
      aria-label="Architectural elevation of book-matched black walnut hearth wall"
    >
      <rect width="960" height="720" fill="#ECE6DA" />
      <rect x="76" y="76" width="808" height="568" fill="#F6F3ED" stroke="#141311" strokeOpacity="0.14" />
      <rect x="96" y="96" width="250" height="528" fill="#563C29" />
      <rect x="614" y="96" width="250" height="528" fill="#563C29" />
      <g fill="#E3C187" opacity="0.85">
        <rect x="108" y="196" width="226" height="3" />
        <rect x="108" y="316" width="226" height="3" />
        <rect x="108" y="436" width="226" height="3" />
        <rect x="626" y="196" width="226" height="3" />
        <rect x="626" y="316" width="226" height="3" />
        <rect x="626" y="436" width="226" height="3" />
      </g>
      <g fill="#3B2719">
        <rect x="96" y="186" width="250" height="10" />
        <rect x="96" y="306" width="250" height="10" />
        <rect x="96" y="426" width="250" height="10" />
        <rect x="614" y="186" width="250" height="10" />
        <rect x="614" y="306" width="250" height="10" />
        <rect x="614" y="426" width="250" height="10" />
      </g>
      <rect x="96" y="502" width="768" height="122" fill="#483121" stroke="#281A10" strokeOpacity="0.6" />
      <line x1="224" y1="502" x2="224" y2="624" stroke="#281A10" strokeOpacity="0.6" />
      <line x1="346" y1="502" x2="346" y2="624" stroke="#281A10" strokeOpacity="0.6" />
      <line x1="614" y1="502" x2="614" y2="624" stroke="#281A10" strokeOpacity="0.6" />
      <line x1="736" y1="502" x2="736" y2="624" stroke="#281A10" strokeOpacity="0.6" />
      <rect x="346" y="96" width="268" height="406" fill="#E1DAD0" />
      <rect x="404" y="330" width="152" height="86" fill="#1C1916" />
      <text x="480" y="52" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#6B655D" letterSpacing="3">
        MOUNT ROYAL — 22&apos;-0&quot; BOOK-MATCHED WALNUT
      </text>
    </svg>
  );
}

function MudroomSprucePlate() {
  return (
    <svg
      viewBox="0 0 960 720"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      role="img"
      aria-label="Architectural elevation of spruce lacquer mudroom lockers and solid oak bench"
    >
      <rect width="960" height="720" fill="#ECE6DA" />
      <rect x="92" y="88" width="776" height="548" fill="#39453B" stroke="#202821" strokeWidth="1.5" />
      <line x1="286" y1="88" x2="286" y2="636" stroke="#202821" strokeWidth="1.5" />
      <line x1="480" y1="88" x2="480" y2="636" stroke="#202821" strokeWidth="1.5" />
      <line x1="674" y1="88" x2="674" y2="636" stroke="#202821" strokeWidth="1.5" />
      <line x1="92" y1="196" x2="868" y2="196" stroke="#202821" strokeWidth="1.5" />
      {[114, 308, 502, 696].map((x) => (
        <g key={x}>
          <rect x={x} y="218" width="150" height="226" fill="#435246" stroke="#263028" />
          <circle cx={x + 48} cy="274" r="5" fill="#C49B5A" />
          <circle cx={x + 102} cy="274" r="5" fill="#C49B5A" />
          <rect x={x} y="504" width="150" height="106" fill="#2F3931" stroke="#202821" />
        </g>
      ))}
      <rect x="84" y="456" width="792" height="26" fill="#C29A6A" stroke="#6B4D2B" />
      <text x="480" y="54" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#6B655D" letterSpacing="3">
        SPRINGBANK — 4-BAY SPRUCE LACQUER &amp; 2&quot; OAK BENCH
      </text>
    </svg>
  );
}

function EnsuiteFlutedPlate() {
  return (
    <svg
      viewBox="0 0 960 720"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      role="img"
      aria-label="Architectural elevation of fluted white oak floating ensuite vanity"
    >
      <rect width="960" height="720" fill="#F0EBE2" />
      <rect x="92" y="88" width="776" height="544" fill="#F8F5EE" stroke="#DDD5C6" />
      <rect x="164" y="128" width="194" height="252" rx="97" fill="#E6E9E7" stroke="#B79256" strokeWidth="2.5" />
      <rect x="468" y="128" width="194" height="252" rx="97" fill="#E6E9E7" stroke="#B79256" strokeWidth="2.5" />
      <rect x="716" y="108" width="128" height="504" fill="#BD9466" stroke="#6E4E2B" />
      <line x1="716" y1="364" x2="844" y2="364" stroke="#6E4E2B" />
      <rect x="128" y="438" width="568" height="134" fill="#C29A6A" stroke="#6E4E2B" />
      <g stroke="#7A552D" strokeOpacity="0.45" strokeWidth="1.2">
        {Array.from({ length: 24 }).map((_, idx) => {
          const x = 148 + idx * 22;
          return <line key={x} x1={x} y1="438" x2={x} y2="572" />;
        })}
      </g>
      <rect x="118" y="414" width="588" height="24" fill="#EDE6DA" stroke="#C5B9A5" />
      <text x="480" y="54" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#6B655D" letterSpacing="3">
        BRIAR HILL — CANTILEVERED FLUTED WHITE OAK
      </text>
    </svg>
  );
}

function DovetailStudyPlate() {
  return (
    <svg
      viewBox="0 0 960 720"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      role="img"
      aria-label="Isometric technical drawing of 1:7 solid oak half-blind dovetail joinery"
    >
      <rect width="960" height="720" fill="#1C1A17" />
      <g stroke="#F5F2EC" strokeOpacity="0.06" strokeWidth="1">
        {[120, 240, 360, 480, 600, 720, 840].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="720" />
        ))}
        {[120, 240, 360, 480, 600].map((y) => (
          <line key={y} x1="0" y1={y} x2="960" y2={y} />
        ))}
      </g>
      <polygon points="180,250 480,155 480,490 180,585" fill="#B89060" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="1.2" />
      <polygon points="480,155 760,250 760,585 480,490" fill="#8C6239" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="1.2" />
      <g fill="#D2AC7E" stroke="#452E18" strokeWidth="1.2">
        <polygon points="480,192 522,206 522,244 480,234" />
        <polygon points="480,276 522,290 522,328 480,318" />
        <polygon points="480,360 522,374 522,412 480,402" />
        <polygon points="480,444 522,458 522,496 480,486" />
      </g>
      <rect x="590" y="118" width="24" height="190" fill="#C49B5A" transform="rotate(14 590 118)" />
      <rect x="590" y="118" width="132" height="20" fill="#DFDAD0" transform="rotate(14 590 118)" />
      <text x="180" y="102" fontFamily="monospace" fontSize="12" fill="#C49B5A" letterSpacing="2">
        SE CALGARY SHOP STANDARD // 0.5 MM TOLERANCE
      </text>
      <text x="180" y="646" fontFamily="monospace" fontSize="11" fill="#A9A296" letterSpacing="2">
        5/8&quot; SOLID HARDWOOD · 1:7 HALF-BLIND DOVETAIL · BLUM MOVENTO
      </text>
    </svg>
  );
}
