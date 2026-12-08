import { HeroStage } from "@/components/HeroStage";
import { ValuePillars } from "@/components/ValuePillars";
import { AboutStudio } from "@/components/AboutStudio";
import { PinnedStory } from "@/components/PinnedStory";
import { HorizontalGallery } from "@/components/HorizontalGallery";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TimberExplorer } from "@/components/TimberExplorer";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { JournalSection } from "@/components/JournalSection";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FadeRise, MaskedLineReveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <>
      {/* 01 · Spatial Architectural Hero */}
      <HeroStage />

      {/* 02 · Four Precision Pillars */}
      <ValuePillars />

      {/* 03 · About Northline Joinery */}
      <AboutStudio />

      {/* 04 · GSAP-Pinned 3-Chapter Craft Story */}
      <PinnedStory />

      {/* 05 · GSAP-Pinned Horizontal Exhibition Gallery */}
      <HorizontalGallery />

      {/* 06 · Full Calgary Millwork Services Grid */}
      <ServicesSection />

      {/* 07 · Four-Step Studio Process */}
      <ProcessSection />

      {/* 08 · Interactive Timber & Alberta Climate Studio */}
      <TimberExplorer />

      {/* 09 · Client & Builder Testimonials */}
      <TestimonialsSection />

      {/* 10 · Calgary Shop Journal & Guides */}
      <JournalSection />

      {/* 11 · Consultation Brief */}
      <section id="inquire" className="py-24 md:py-32 bg-[#F5F2EC]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <FadeRise className="lg:col-span-5">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E653E]">
                Get In Touch
              </span>
              <h2 className="mt-4 font-serif text-4xl md:text-6xl font-medium tracking-[-0.02em] leading-[1.03] text-[#141311]">
                <MaskedLineReveal>
                  Start your <em className="italic text-[#8E653E]">Calgary</em> transformation.
                </MaskedLineReveal>
              </h2>
              <p className="mt-6 text-[16px] leading-relaxed text-[#534E47] max-w-sm">
                One studio team from laser scan to final scribe. Share your architectural brief or renovation timeline below.
              </p>

              <div className="mt-10 pt-8 hairline-t space-y-4 font-mono text-xs tracking-[0.06em] text-[#534E47]">
                <div>CALGARY, ALBERTA</div>
                <div>(403) 555-0194 · HELLO@NORTHLINEJOINERY.CA</div>
              </div>
            </FadeRise>

            <FadeRise delay={0.1} className="lg:col-span-7">
              <ConsultationForm />
            </FadeRise>
          </div>
        </div>
      </section>
    </>
  );
}
