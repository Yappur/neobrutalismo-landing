"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface BrutalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export function BrutalButton({ variant = "primary", className = "", children, ...props }: BrutalButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const baseStyles = "relative inline-flex items-center justify-center border-[3px] border-ink font-display uppercase tracking-tight px-8 py-4 text-ink transition-colors";
  
  const variantStyles = {
    primary: "bg-cyan",
    secondary: "bg-lime",
    ghost: "bg-transparent",
  };

  useLayoutEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const ctx = gsap.context(() => {
      // Set initial shadow
      gsap.set(btn, { boxShadow: "6px 6px 0px #1A1A1B" });

      // Hover animation with GSAP for that extra physical feel
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, {
          x: 4,
          y: 4,
          boxShadow: "2px 2px 0px #1A1A1B",
          duration: 0.15,
          ease: "power2.out",
        });
      });

      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          boxShadow: "6px 6px 0px #1A1A1B",
          duration: 0.2,
          ease: "power2.out",
        });
      });
      
      btn.addEventListener("mousedown", () => {
        gsap.to(btn, {
          x: 6,
          y: 6,
          boxShadow: "0px 0px 0px #1A1A1B",
          duration: 0.1,
        });
      });
      
      btn.addEventListener("mouseup", () => {
        gsap.to(btn, {
          x: 4,
          y: 4,
          boxShadow: "2px 2px 0px #1A1A1B",
          duration: 0.1,
        });
      });
    }, buttonRef);

    return () => ctx.revert();
  }, []);

  return (
    <button
      ref={buttonRef}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
