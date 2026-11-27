"use client";

import Image from "next/image";
import { Minus, PenLine } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useLocale } from "next-intl";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { spring } from "@/components/motion/presets";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { useSite } from "@/content/site";
import { resolveLocale } from "@/i18n/routing";
import { formatArticleDate } from "@/lib/blog/markdown";
import { fetchCeoTabItems, type CeoTabItem } from "@/lib/ceo-column/latest";

const storageKey = "vispe_ceo_column_tab";

function readStoredOpen(): boolean {
  try {
    return window.localStorage.getItem(storageKey) === "open";
  } catch {
    return false;
  }
}

function storeOpen(open: boolean) {
  try {
    window.localStorage.setItem(storageKey, open ? "open" : "closed");
  } catch {
    // Sem acesso ao armazenamento: na próxima página, a aba volta minimizada.
  }
}

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark";


/**
 * Aba lateral da Coluna do CEO, só no desktop: flutua na borda direita, por cima
 * da página, sem alterar o layout. Começa minimizada e o navegador lembra a
 * escolha. Busca os textos depois do load; sem textos, não aparece.
 */
export function CeoColumnTab() {
  const locale = resolveLocale(useLocale());
  const { ceoColumn } = useSite();
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const [items, setItems] = useState<readonly CeoTabItem[]>([]);
  const [open, setOpen] = useState(false);
  // Só leva o foco quando a pessoa usou a aba, nunca ao carregar a página.
  const moveFocus = useRef(false);
  // O botão novo só existe depois da animação de saída do anterior: o foco vai ao montar.
  const focusOnMount = useCallback((button: HTMLButtonElement | null) => {
    if (!button || !moveFocus.current) return;
    moveFocus.current = false;
    button.focus();
  }, []);

  useEffect(() => {
    let active = true;
    const start = () => {
      fetchCeoTabItems(locale).then((next) => {
        if (!active) return;
        setItems(next);
        setOpen(readStoredOpen());
      });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      active = false;
      window.removeEventListener("load", start);
    };
  }, [locale]);

  const toggle = useCallback((next: boolean) => {
    moveFocus.current = true;
    storeOpen(next);
    setOpen(next);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") toggle(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, toggle]);

  if (items.length === 0) return null;

  const author = items[0].author ?? "";
  const transition = reduceMotion ? { duration: 0 } : spring.snappy;
  const hidden = { opacity: 0, x: reduceMotion ? 0 : 24 };

  return (
    <div className="fixed top-1/2 right-0 z-30 hidden -translate-y-1/2 lg:block">
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <m.aside
            key="panel"
            id={panelId}
            aria-label={ceoColumn.title}
            initial={hidden}
            animate={{ opacity: 1, x: 0 }}
            exit={hidden}
            transition={transition}
            className="mr-4 max-h-[calc(100dvh-12rem)] w-80 overflow-y-auto rounded-3xl border border-paper/10 bg-ink p-6 text-paper shadow-[0_1px_2px_rgba(38,38,38,0.06),0_16px_40px_-12px_rgba(38,38,38,0.28)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Image
                  src="/media/ceo/ceo-profile-160.webp"
                  alt={author || ceoColumn.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-full object-cover"
                />
                <div>
                  {author && <p className="text-base font-semibold text-paper">{author}</p>}
                  <p className="text-xs font-medium uppercase tracking-wide text-brand">{ceoColumn.title}</p>
                </div>
              </div>
              <button
                ref={focusOnMount}
                type="button"
                aria-expanded
                aria-controls={panelId}
                aria-label={ceoColumn.minimize}
                title={ceoColumn.minimize}
                onClick={() => toggle(false)}
                className={`-mt-1 -mr-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper ${focusRing}`}
              >
                <Minus className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <ul className="mt-6 space-y-5">
              {items.map((item) => (
                <li key={item.slug} className="border-t border-paper/10 pt-5">
                  <span aria-hidden className="block text-4xl leading-none text-brand">
                    “
                  </span>
                  <Link
                    href={`/coluna-do-ceo/${item.slug}`}
                    lang={item.contentLocale}
                    className={`mt-2 block rounded-sm text-lg font-semibold leading-snug text-paper hover:text-brand ${focusRing}`}
                  >
                    {item.title}
                  </Link>
                  <time dateTime={item.publishedAt} className="mt-2 block text-xs text-paper/60">
                    {formatArticleDate(item.publishedAt, locale)}
                  </time>
                </li>
              ))}
            </ul>
            <Link href="/coluna-do-ceo" className={`mt-6 inline-block rounded-sm text-sm font-medium text-brand hover:underline ${focusRing}`}>
              {ceoColumn.seeAll}
            </Link>
          </m.aside>
        ) : (
          <m.button
            key="tab"
            ref={focusOnMount}
            type="button"
            aria-expanded={false}
            onClick={() => toggle(true)}
            initial={hidden}
            animate={{ opacity: 1, x: 0 }}
            exit={hidden}
            transition={transition}
            className={`flex items-center gap-2 rounded-l-2xl bg-ink px-3 py-4 text-sm font-semibold text-paper shadow-[0_8px_24px_-6px_rgba(38,38,38,0.45)] [writing-mode:vertical-rl] ${focusRing} focus-visible:ring-offset-2`}
          >
            <PenLine className="h-4 w-4" aria-hidden />
            {ceoColumn.title}
          </m.button>
        )}
      </AnimatePresence>
    </div>
  );
}
