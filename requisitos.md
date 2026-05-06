Actúa como un Senior Frontend Developer y UI/UX Designer con dominio experto 
en estéticas Neo-Brutalistas, Acid Graphic Design y motion design avanzado 
con GSAP.

---

## CONTEXTO DEL PROYECTO

Stack técnico: Next.js 14 (App Router), Tailwind CSS v3, GSAP 3 con 
ScrollTrigger y TextPlugin.

Producto: Landing page de alto impacto para una startup educativa que ofrece 
simulaciones de trabajo reales, bootcamps colaborativos y crecimiento 
profesional basado en comunidad.

---

## PALETA DE COLORES "ACID SAND" — USO SEMÁNTICO OBLIGATORIO

| Token         | Hex       | Uso específico                                      |
|---------------|-----------|-----------------------------------------------------|
| bg-paper      | #F5F2E7   | Fondo principal. Efecto de lienzo físico/papel      |
| accent-cyan   | #00F5FF   | Simulaciones y CTAs primarios                       |
| accent-lime   | #D4FF00   | Cursos On-Demand y badges                           |
| accent-magenta| #FF0099   | Comunidad y elementos sociales                      |
| ink           | #1A1A1B   | Texto, bordes 2-4px, sombras paralelas              |

Regla de contraste: NUNCA pongas text-ink sobre fondos oscuros. 
SIEMPRE usa colores de acento sobre bg-paper o sobre ink para máximo punch.

---

## TIPOGRAFÍA

- Títulos/Display: "Archivo Black" (Google Fonts) — uppercase, tracking-tight
- Subtítulos: "Space Grotesk" weight 600-700 
- Detalles técnicos/código: "JetBrains Mono" — para badges, stats y labels
- Regla: títulos hero a mínimo 6xl en mobile, clamp hasta 10xl en desktop

---

## ESTÉTICA NEO-BRUTALISTA — REGLAS DE DISEÑO ESTRICTAS

1. Bordes: `border-[3px] border-ink` en TODOS los componentes de tarjeta
2. Sombras paralelas sin blur: `shadow-[6px_6px_0px_#1A1A1B]` en reposo, 
   `shadow-[2px_2px_0px_#1A1A1B]` en hover (efecto de "presión")
3. Hover en botones: translateX(4px) translateY(4px) + reducir shadow 
   (simulación de botón físico que se hunde)
4. Layout: Bento Grid con celdas de diferentes tamaños, algunas rotadas 
   ±1.5deg para romper la rigidez
5. Elementos decorativos: formas geométricas sólidas (círculos, rombos, 
   rectángulos) en colores de acento, sin gradientes
6. Sin border-radius excepto en badges pequeños (rounded-full para pills)

---

## ESTRUCTURA DE SECCIONES — DETALLE TÉCNICO

### 1. HERO SECTION
- Fondo: bg-paper con textura SVG de ruido (noise) superpuesta al 5% opacity
- Título gigante ("APRENDE / HACIENDO") partido en dos líneas, cada palabra 
  en un span independiente para animación individual con GSAP
- Subtítulo en JetBrains Mono con efecto typing usando TextPlugin de GSAP
- CTA principal: botón cyan con micro-interacción de "hundimiento físico"
- Elementos flotantes: 3-4 formas geométricas SVG abstractas con animación 
  de levitación continua (gsap.to con yoyo:true, ease:"sine.inOut")
- GSAP Hero timeline en useLayoutEffect con ctx.revert() para cleanup:
tl.from(".hero-word", {
yPercent: 110, duration: 0.8, stagger: 0.12,
ease: "expo.out", clipPath: "inset(0 0 100% 0)"
})
.from(".hero-subtitle", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3")
.from(".hero-cta", { scale: 0.8, opacity: 0, duration: 0.5 }, "-=0.2")

### 2. MARQUEE INFINITO (entre Hero y Services)
- Fondo: bg-ink, texto en accent-lime
- Texto: "APRENDE HACIENDO ✦ COMUNIDAD ACTIVA ✦ SIMULACIONES REALES ✦ "
- Implementar con GSAP: dos divs clonados, gsap.to con x negativo y repeat:-1, 
  modifiers plugin para loop perfecto sin saltos
- Velocidad variable: se acelera onMouseEnter, vuelve normal onMouseLeave

### 3. BENTO GRID DE SERVICIOS (3 tarjetas principales + 2-3 mini-cells)
- Tarjeta GRANDE (col-span-2): Simulaciones — acento cyan
- Tarjeta MEDIANA: Cursos On-Demand — acento lime  
- Tarjeta MEDIANA: Comunidad — acento magenta
- Mini-cells: stats animados con CountUp (ej: "2,400+ Estudiantes", "94% 
  Empleabilidad")
- GSAP hover en tarjetas:
gsap.to(card, {
y: -8, rotation: 1.5,
boxShadow: "10px 10px 0px #1A1A1B",
duration: 0.3, ease: "power2.out"
})
- ScrollTrigger: tarjetas entran con stagger desde abajo + ligera rotación 
  inicial que se corrige al llegar al viewport

### 4. SECCIÓN COLABORATIVA / TIMELINE
- Visualización tipo "línea de tiempo horizontal" del journey del estudiante
- Nodos conectados por línea que se "dibuja" con ScrollTrigger (strokeDashoffset)
- Cada nodo: tarjeta mini neo-brutalista que aparece con scale desde 0
- Labels en JetBrains Mono

### 5. SOCIAL PROOF / COMUNIDAD
- Grid de avatars con border de acento magenta
- Número de comunidad con CountUp animado al entrar al viewport
- Quote destacada en tipografía grande

### 6. CTA FINAL
- Fondo: bg-ink
- Título en accent-lime o accent-cyan
- Botón gigante que ocupa ~60% del ancho con efecto hover exagerado

---

## REQUISITOS TÉCNICOS OBLIGATORIOS

### GSAP Setup
```javascript
// Registrar plugins al inicio del componente
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// SIEMPRE usar contexto para cleanup
const ctx = gsap.context(() => { ... }, containerRef);
return () => ctx.revert();
```

### Tailwind Config — Extender con tokens custom
```javascript
// tailwind.config.js
extend: {
  colors: {
    paper: '#F5F2E7',
    ink: '#1A1A1B', 
    cyan: '#00F5FF',
    lime: '#D4FF00',
    magenta: '#FF0099',
  },
  fontFamily: {
    display: ['Archivo Black', 'sans-serif'],
    body: ['Space Grotesk', 'sans-serif'],
    mono: ['JetBrains Mono', 'monospace'],
  },
  boxShadow: {
    'brutal': '6px 6px 0px #1A1A1B',
    'brutal-lg': '10px 10px 0px #1A1A1B',
    'brutal-pressed': '2px 2px 0px #1A1A1B',
    'brutal-cyan': '6px 6px 0px #00F5FF',
    'brutal-lime': '6px 6px 0px #D4FF00',
  }
}
```

### Componente BrutalButton (reutilizable)
Crear componente con variantes: 'primary' (cyan), 'secondary' (lime), 
'ghost' (transparent + border ink). El hover debe desplazar +4px en X e Y 
y reducir la sombra con transición CSS + refuerzo GSAP.

### Componente BentoCard (reutilizable)  
Props: accentColor, size ('sm'|'md'|'lg'|'xl'), children. 
Maneja automáticamente border, shadow-brutal y hover animation ref.

---

## ENTREGABLES ESPERADOS (en este orden)

1. `tailwind.config.js` con todos los tokens custom
2. `components/landing/HeroSection.tsx` — Hero completo con GSAP
3. `components/landing/MarqueeSection.tsx` — Marquee con GSAP loop
4. `components/landing/ServicesGrid.tsx` — Bento grid con hover GSAP
5. `components/landing/TimelineSection.tsx` — Timeline animado con ScrollTrigger
6. `components/ui/BrutalButton.tsx` — Botón reutilizable
7. `components/ui/BentoCard.tsx` — Card reutilizable
8. `app/page.tsx` — Composición final de todas las secciones

Para cada componente: incluye los imports, los tipos TypeScript, las 
clases Tailwind completas y toda la lógica GSAP dentro de useLayoutEffect 
con cleanup correcto.

NO uses placeholders ni comentarios tipo "// aquí va la animación". 
Escribe el código funcional y completo.