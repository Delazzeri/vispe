"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type AwardSealProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  note: string;
  /** Alinha o balão à borda do selo nas pontas da fileira, para não vazar da tela no celular. */
  align: "start" | "center" | "end";
};

/**
 * Selo com balão explicativo: abre no hover e no foco (desktop/teclado) e no toque (celular).
 * O texto fica sempre no HTML (só escondido), para continuar indexável.
 */
export function AwardSeal({ src, width, height, alt, note, align }: AwardSealProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const rootRef = useRef<HTMLSpanElement>(null);
  const pointerType = useRef<string>("");
  const wasOpen = useRef(false);

  // Toque fora ou Esc fecham o balão.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <span ref={rootRef} className="relative block">
      <button
        type="button"
        aria-describedby={tooltipId}
        className="block cursor-help rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setOpen(false);
        }}
        onPointerDown={(event) => {
          pointerType.current = event.pointerType;
          wasOpen.current = open;
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => {
          // No toque, alterna; o foco do toque (Android) já abriu, por isso compara com o estado de antes.
          if (pointerType.current === "touch" || pointerType.current === "pen") setOpen(!wasOpen.current);
          pointerType.current = "";
        }}
      >
        <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 108px, 84px" className="h-auto w-21 md:w-27" />
      </button>

      <span
        id={tooltipId}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute bottom-full z-20 mb-3 w-56 rounded-xl bg-fg px-3.5 py-2.5 text-left text-xs leading-snug text-surface shadow-lg",
          "transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none",
          align === "start" && "left-0 origin-bottom-left",
          align === "center" && "left-1/2 -translate-x-1/2 origin-bottom",
          align === "end" && "right-0 origin-bottom-right",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0",
        )}
      >
        {note}
        {/* Seta apontando para o centro do selo. */}
        <span
          aria-hidden
          className={cn(
            "absolute top-full -mt-1.5 size-3 rotate-45 bg-fg",
            align === "start" && "left-10.5 -translate-x-1/2 md:left-13.5",
            align === "center" && "left-1/2 -translate-x-1/2",
            align === "end" && "right-10.5 translate-x-1/2 md:right-13.5",
          )}
        />
      </span>
    </span>
  );
}
