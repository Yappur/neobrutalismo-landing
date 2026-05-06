"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CountUp from "react-countup";
import { BentoCard } from "../ui/BentoCard";
import { BrutalButton } from "../ui/BrutalButton";

gsap.registerPlugin(ScrollTrigger);

export function ServicesGrid() {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // ScrollTrigger for staggering cards
      gsap.from(".bento-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 100,
        opacity: 0,
        rotation: 3,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 bg-paper relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-5xl md:text-7xl uppercase text-ink mb-12 tracking-tight">
          NUESTRO <span className="text-magenta" style={{ textShadow: "4px 4px 0px #1A1A1B" }}>ECOSISTEMA</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          
          {/* Large Card: Simulaciones */}
          <BentoCard size="xl" accentColor="cyan" className="bento-item bg-cyan/10">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="inline-block px-4 py-1 border-[2px] border-ink bg-cyan font-mono text-sm uppercase mb-4 shadow-brutal-pressed font-bold">
                  Práctica Real
                </div>
                <h3 className="font-display text-4xl md:text-5xl uppercase text-ink tracking-tight mb-4">
                  Simulaciones de Trabajo
                </h3>
                <p className="font-body text-lg text-ink/80 max-w-md">
                  Deja de ver tutoriales. Empieza a resolver problemas reales con nuestro simulador de entornos laborales. Herramientas, tickets y PRs reales.
                </p>
              </div>
              <div className="mt-8">
                <BrutalButton variant="primary">Ver Simulaciones</BrutalButton>
              </div>
            </div>
          </BentoCard>

          {/* Medium Card: Cursos */}
          <BentoCard size="md" accentColor="lime" className="bento-item bg-lime/10 xl:col-span-2">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="inline-block px-4 py-1 border-[2px] border-ink bg-lime font-mono text-sm uppercase mb-4 shadow-brutal-pressed font-bold">
                  On-Demand
                </div>
                <h3 className="font-display text-3xl uppercase text-ink tracking-tight mb-4">
                  Cursos Especializados
                </h3>
                <p className="font-body text-ink/80">
                  Rutas de aprendizaje curadas y diseñadas para el mercado actual. Aprende el stack moderno.
                </p>
              </div>
            </div>
          </BentoCard>

          {/* Medium Card: Comunidad */}
          <BentoCard size="md" accentColor="magenta" className="bento-item bg-magenta/10 xl:col-span-2">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="inline-block px-4 py-1 border-[2px] border-ink bg-magenta font-mono text-sm uppercase mb-4 text-white shadow-brutal-pressed font-bold">
                  Networking
                </div>
                <h3 className="font-display text-3xl uppercase text-ink tracking-tight mb-4">
                  Comunidad Activa
                </h3>
                <p className="font-body text-ink/80">
                  Conecta con miles de estudiantes, mentores y reclutadores. Construye tu red profesional.
                </p>
              </div>
            </div>
          </BentoCard>

          {/* Mini Card: Stats 1 */}
          <BentoCard size="sm" className="bento-item items-center justify-center text-center bg-[#F5F2E7]">
            <h4 className="font-display text-5xl text-cyan" style={{ textShadow: "2px 2px 0px #1A1A1B" }}>
              <CountUp end={2400} duration={3} enableScrollSpy scrollSpyOnce />+
            </h4>
            <p className="font-mono text-sm mt-2 font-bold uppercase text-ink">Estudiantes</p>
          </BentoCard>

          {/* Mini Card: Stats 2 */}
          <BentoCard size="sm" className="bento-item items-center justify-center text-center bg-[#F5F2E7]">
            <h4 className="font-display text-5xl text-lime" style={{ textShadow: "2px 2px 0px #1A1A1B" }}>
              <CountUp end={94} duration={3} enableScrollSpy scrollSpyOnce />%
            </h4>
            <p className="font-mono text-sm mt-2 font-bold uppercase text-ink">Empleabilidad</p>
          </BentoCard>
          
        </div>
      </div>
    </section>
  );
}
