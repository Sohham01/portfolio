"use client";

import { useEffect, useRef } from "react";
import type { PracticeLensId } from "@/data/portfolio";

interface VantaEffect {
  setOptions?: (opts: Record<string, unknown>) => void;
  resize?: () => void;
  destroy?: () => void;
}

const LENS_PALETTES: Record<
  PracticeLensId,
  { highlightColor: number; midtoneColor: number; lowlightColor: number; baseColor: number }
> = {
  data: {
    highlightColor: 0xf4b67d,
    midtoneColor: 0x6c7ee6,
    lowlightColor: 0x2a2046,
    baseColor: 0x0f121b,
  },
  ai: {
    highlightColor: 0xf29f78,
    midtoneColor: 0x8f74eb,
    lowlightColor: 0x341c44,
    baseColor: 0x0f121b,
  },
  software: {
    highlightColor: 0x80cdb2,
    midtoneColor: 0x5c79d6,
    lowlightColor: 0x1c2742,
    baseColor: 0x0f121b,
  },
  product: {
    highlightColor: 0xf6c58e,
    midtoneColor: 0xc682b6,
    lowlightColor: 0x2e2348,
    baseColor: 0x0f121b,
  },
};

export function VantaDuskFog({
  lens = "data",
  subtle = false,
}: {
  lens?: PracticeLensId;
  subtle?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<VantaEffect | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let cancelled = false;
    let observer: ResizeObserver | null = null;

    const init = async () => {
      try {
        const [THREE, vantaModule] = await Promise.all([
          import("three"),
          import("vanta/dist/vanta.fog.min"),
        ]);

        if (cancelled || !el) return;

        const factory = vantaModule.default ?? vantaModule;
        const palette = LENS_PALETTES[lens];

        effectRef.current = factory({
          el,
          THREE,
          mouseControls: !subtle,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          highlightColor: palette.highlightColor,
          midtoneColor: palette.midtoneColor,
          lowlightColor: palette.lowlightColor,
          baseColor: palette.baseColor,
          blurFactor: subtle ? 0.72 : 0.62,
          speed: subtle ? 0.65 : 1.05,
          zoom: subtle ? 1.15 : 0.92,
        }) as VantaEffect;

        observer = new ResizeObserver(() => {
          effectRef.current?.resize?.();
        });
        observer.observe(el);
      } catch {
        // Fallback gracefully to the underlying CSS Dusk gradient
      }
    };

    init();

    return () => {
      cancelled = true;
      observer?.disconnect();
      effectRef.current?.destroy?.();
      effectRef.current = null;
    };
    // Init once on mount; palette shifts happen via setOptions below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtle]);

  useEffect(() => {
    const palette = LENS_PALETTES[lens];
    effectRef.current?.setOptions?.({
      highlightColor: palette.highlightColor,
      midtoneColor: palette.midtoneColor,
      lowlightColor: palette.lowlightColor,
      baseColor: palette.baseColor,
    });
  }, [lens]);

  return (
    <div
      ref={containerRef}
      className={subtle ? "vanta-fog vanta-fog--subtle" : "vanta-fog"}
      aria-hidden="true"
    />
  );
}
