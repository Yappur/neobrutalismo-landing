"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";

export function MarqueeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const ctx = gsap.context(() => {
      // Calculate total width of one set of text to loop correctly.
      // Since we rely on flex layout, we'll animate xPercent to -50% because we duplicate the content exactly once
      // to make a seamless loop (2 identical children).

      tweenRef.current = gsap.to(marquee, {
        xPercent: -50,
        repeat: -1,
        duration: 15,
        ease: "none",
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 2.5, duration: 0.5 });
    }
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.5 });
    }
  };

  const text = "APRENDE HACIENDO ✦ COMUNIDAD ACTIVA ✦ SIMULACIONES REALES ✦ ";

  return (
    <section 
      ref={containerRef}
      className="relative w-full overflow-hidden bg-ink py-6 border-y-[3px] border-ink shadow-brutal-lg -mt-[3px] z-20"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* We need an inner wrapper that is wide enough to hold two copies side by side */}
      <div 
        ref={marqueeRef}
        className="flex whitespace-nowrap w-max"
      >
        {/* First block */}
        <div className="flex font-display text-4xl md:text-6xl text-lime tracking-widest pl-4">
          {text} {text} {text}
        </div>
        {/* Cloned block for seamless loop */}
        <div className="flex font-display text-4xl md:text-6xl text-lime tracking-widest pl-4">
          {text} {text} {text}
        </div>
      </div>
    </section>
  );
}
