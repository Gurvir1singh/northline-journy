import { HeroStage } from "@/components/HeroStage";
import { ValuePillars } from "@/components/ValuePillars";
import { AboutStudio } from "@/components/AboutStudio";
import { PinnedStory } from "@/components/PinnedStory";
import { HorizontalGallery } from "@/components/HorizontalGallery";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TimberExplorer } from "@/components/TimberExplorer";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FadeRise } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <>
      <HeroStage />

      <ValuePillars />

      <AboutStudio />

      <PinnedStory />

      <HorizontalGallery />

      <ServicesSection />

      <ProcessSection />

      <TimberExplorer />

      <TestimonialsSection />

      {/* Contact / Free Quote Section */}
      <section id="inquire" className="py-20 md:py-28 bg-[#F3F6F0]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <FadeRise className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#5C7A52]">
                Get In Touch
              </span>
              <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.06] text-[#121C16]">
                Let’s talk about your new kitchen.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-[#425247] max-w-sm">
                Tell us what you want to build. We’ll reply within one day to set up a free home visit and quote.
              </p>

              <div className="mt-10 pt-8 hairline-t space-y-3 text-sm font-medium text-[#121C16]">
                <div>Calgary, Alberta</div>
                <div>(403) 555-0194 · hello@northlinejoinery.ca</div>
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
