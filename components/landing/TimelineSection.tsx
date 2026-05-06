"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineSteps = [
  { id: 1, title: "Fundamentos", color: "cyan" },
  { id: 2, title: "Simulaciones", color: "lime" },
  { id: 3, title: "Colaboración", color: "magenta" },
  { id: 4, title: "Empleabilidad", color: "ink" },
];

export function TimelineSection() {
  const containerRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate line drawing
      if (lineRef.current) {
        const length = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });

        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1,
          },
        });
      }

      // Animate nodes popping in
      gsap.from(".timeline-node", {
        scale: 0,
        opacity: 0,
        rotation: -10,
        stagger: 0.2,
        duration: 0.6,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          end: "bottom center",
          scrub: true,
        },
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-paper relative z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl md:text-6xl uppercase text-ink mb-16 text-center tracking-tight">
          TU CAMINO AL <span className="text-lime" style={{ textShadow: "4px 4px 0px #1A1A1B" }}>ÉXITO</span>
        </h2>

        <div className="relative mt-20">
          {/* Animated SVG Line connecting nodes */}
          <div className="absolute top-1/2 left-0 w-full h-[4px] -translate-y-1/2 hidden md:block">
            <svg width="100%" height="40" className="overflow-visible">
              <path
                ref={lineRef}
                d="M 0 20 L 2000 20"
                fill="none"
                stroke="#1A1A1B"
                strokeWidth="4"
                strokeDasharray="10 10" // Initial dash for styling if not animating, but overwritten by GSAP
              />
            </svg>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center relative z-10 gap-12 md:gap-4">
            {timelineSteps.map((step, index) => {
              const bgColors: Record<string, string> = {
                cyan: "bg-cyan",
                lime: "bg-lime",
                magenta: "bg-magenta",
                ink: "bg-ink text-white",
              };

              const shadowColors: Record<string, string> = {
                cyan: "#00F5FF",
                lime: "#D4FF00",
                magenta: "#FF0099",
                ink: "#1A1A1B",
              };

              return (
                <div key={step.id} className="timeline-node flex flex-col items-center">
                  <div 
                    className={`w-20 h-20 md:w-24 md:h-24 rounded-full border-[3px] border-ink flex items-center justify-center font-display text-2xl md:text-3xl ${bgColors[step.color]} relative z-20`}
                    style={{ boxShadow: `6px 6px 0px #1A1A1B` }}
                  >
                    {step.id}
                  </div>
                  <div className="mt-6 border-[3px] border-ink bg-white px-4 py-2 text-center" style={{ boxShadow: `4px 4px 0px #1A1A1B` }}>
                    <span className="font-mono font-bold uppercase text-ink">{step.title}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
