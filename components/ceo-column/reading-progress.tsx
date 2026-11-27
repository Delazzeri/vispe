"use client";

import { m, useScroll } from "motion/react";

/** Linha fina no topo que mostra quanto do texto já foi lido. Usa só transform (scaleX). */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();

  return <m.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-brand" />;
}
