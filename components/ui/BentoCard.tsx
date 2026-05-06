"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";

type AccentColor = "cyan" | "lime" | "magenta" | "ink";
type Size = "sm" | "md" | "lg" | "xl";

interface BentoCardProps {
  accentColor?: AccentColor;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

export function BentoCard({ accentColor = "ink", size = "md", className = "", children }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const baseStyles = "relative border-[3px] border-ink bg-paper overflow-hidden flex flex-col";
  
  const sizeStyles = {
    sm: "p-4 col-span-1 min-h-[150px]",
    md: "p-6 col-span-1 min-h-[250px]",
    lg: "p-8 col-span-2 min-h-[350px]",
    xl: "p-10 col-span-2 lg:col-span-3 min-h-[400px]",
  };
  
  // Just for decorative border/accents if needed, though requirements say bg-paper.
  // The accent might be used for specific inner elements or a small top-border if desired,
  // but we'll store it as a data attribute or use it to color specific accents if requested.
  // Let's use accent color to style the shadow on hover dynamically!

  const accentHex = {
    cyan: "#00F5FF",
    lime: "#D4FF00",
    magenta: "#FF0099",
    ink: "#1A1A1B"
  };

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(card, { boxShadow: "6px 6px 0px #1A1A1B" });

      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -8,
          rotation: 1.5,
          boxShadow: `10px 10px 0px #1A1A1B`,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          rotation: 0,
          boxShadow: "6px 6px 0px #1A1A1B",
          duration: 0.4,
          ease: "power2.out",
        });
      });
    }, cardRef);

    return () => ctx.revert();
  }, [accentColor]);

  return (
    <div
      ref={cardRef}
      className={`${baseStyles} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </div>
  );
}
