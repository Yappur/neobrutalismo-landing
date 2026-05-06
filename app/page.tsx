import { HeroSection } from "@/components/landing/HeroSection";
import { MarqueeSection } from "@/components/landing/MarqueeSection";
import { ServicesGrid } from "@/components/landing/ServicesGrid";
import { TimelineSection } from "@/components/landing/TimelineSection";
import { BrutalButton } from "@/components/ui/BrutalButton";

export default function Home() {
  return (
    <main className="bg-paper min-h-screen">
      <HeroSection />
      <MarqueeSection />
      <ServicesGrid />
      <TimelineSection />
      
      {/* FINAL CTA SECTION */}
      <section className="py-32 bg-ink border-t-[3px] border-ink relative overflow-hidden flex flex-col items-center text-center px-6">
        <h2 className="font-display text-5xl md:text-8xl text-lime uppercase mb-12 tracking-tighter relative z-10">
          ¿LISTO PARA <br />
          <span className="text-cyan">IMPACTAR?</span>
        </h2>
        <div className="w-full md:w-[60%] relative z-10">
          <BrutalButton variant="primary" className="w-full text-2xl md:text-4xl py-8 shadow-brutal-lime hover:shadow-brutal-pressed">
            INICIA TU CARRERA AHORA
          </BrutalButton>
        </div>
        
        {/* Decorative elements for the dark CTA */}
        <div className="absolute top-10 left-10 w-32 h-32 border-[3px] border-cyan rotate-45 opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 rounded-full border-[3px] border-magenta opacity-20"></div>
      </section>
    </main>
  );
}
