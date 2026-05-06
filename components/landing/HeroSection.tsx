"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { BrutalButton } from "../ui/BrutalButton";

// Register TextPlugin
gsap.registerPlugin(TextPlugin);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Ensure words start hidden properly
      gsap.set(".hero-word", { yPercent: 110, clipPath: "inset(0 0 100% 0)" });
      
      tl.to(".hero-word", {
        yPercent: 0,
        clipPath: "inset(0 0 0% 0)",
        duration: 0.8,
        stagger: 0.12,
        ease: "expo.out",
      })
      .from(".hero-subtitle", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3")
      // Typing effect for the subtitle
      .to(subtitleRef.current, {
        text: "Simulaciones reales. Bootcamps colaborativos. Crecimiento garantizado.",
        duration: 2,
        ease: "none",
      }, "-=0.2")
      .from(".hero-cta", { scale: 0.8, opacity: 0, duration: 0.5 }, "-=1");

      // Floating geometric elements animation
      gsap.to(".floating-shape-1", {
        y: -30,
        rotation: 15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(".floating-shape-2", {
        y: 20,
        rotation: -20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(".floating-shape-3", {
        y: -25,
        x: 10,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-paper px-6"
    >
      {/* SVG Noise Texture Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      {/* Floating Decorative Shapes */}
      <div className="absolute top-1/4 left-10 md:left-1/4 floating-shape-1 z-0">
        <div className="w-24 h-24 bg-magenta border-[3px] border-ink shadow-brutal rounded-full"></div>
      </div>
      <div className="absolute top-1/3 right-10 md:right-1/4 floating-shape-2 z-0">
        <div className="w-20 h-20 bg-lime border-[3px] border-ink shadow-brutal rotate-12"></div>
      </div>
      <div className="absolute bottom-1/4 left-20 floating-shape-3 z-0">
        <div className="w-0 h-0 border-l-[35px] border-l-transparent border-r-[35px] border-r-transparent border-b-[60px] border-b-cyan relative">
           {/* Neo-brutalist triangle needs custom CSS or SVG, let's use SVG for precision with border */}
           <svg width="80" height="80" viewBox="0 0 80 80" className="absolute -left-[40px] top-0 overflow-visible">
              <polygon points="40,10 70,70 10,70" fill="#00F5FF" stroke="#1A1A1B" strokeWidth="3" style={{ filter: "drop-shadow(6px 6px 0px #1A1A1B)" }}/>
           </svg>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto w-full">
        <h1 className="font-display text-[clamp(4rem,10vw,10rem)] leading-[0.85] uppercase text-ink tracking-tighter flex flex-col items-center">
          <div className="overflow-hidden pb-4">
            <span className="hero-word inline-block">APRENDE</span>
          </div>
          <div className="overflow-hidden pb-4">
            <span className="hero-word inline-block text-cyan" style={{ textShadow: "4px 4px 0px #1A1A1B" }}>HACIENDO</span>
          </div>
        </h1>

        <p 
          className="hero-subtitle mt-8 text-xl md:text-2xl font-mono text-ink max-w-2xl min-h-[3rem]"
        >
          {/* Text plugin will type here */}
          <span ref={subtitleRef}></span>
          <span className="animate-pulse ml-1">_</span>
        </p>

        <div className="hero-cta mt-12">
          <BrutalButton variant="primary" className="text-xl md:text-2xl px-10 py-5">
            EMPEZAR AHORA
          </BrutalButton>
        </div>
      </div>
    </section>
  );
}
