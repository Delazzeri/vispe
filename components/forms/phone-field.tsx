"use client";

import "flag-icons/css/flag-icons.min.css";
import { useEffect, useId, useMemo, useRef, useState, type InputHTMLAttributes, type KeyboardEvent } from "react";
import { useLocale } from "next-intl";
import { AsYouType, getCountries, getCountryCallingCode, getExampleNumber, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import examples from "libphonenumber-js/mobile/examples";
import { inputClass } from "@/components/ui/form-field";
import { resolveLocale, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

type PhoneFieldProps = {
  id: string;
  /** Nome do campo que vai para o formulário: recebe o número já com o código do país (+55 …). */
  name: string;
  required?: boolean;
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name" | "type" | "value" | "onChange" | "required" | "placeholder">;
};

type Country = { iso: CountryCode; code: string; name: string };

const displayTag: Record<Locale, string> = { "pt-BR": "pt-BR", "en-US": "en" };

/** Padrão do país: Brasil no site em português, EUA no site em inglês. */
const defaultCountry = (locale: Locale): CountryCode => (locale === "en-US" ? "US" : "BR");

/**
 * Campo de telefone com seletor de país à esquerda (bandeira, nome e código).
 * O número é formatado e validado conforme o país escolhido. O valor enviado é
 * o número internacional (+55 51 99999-9999), no campo oculto `name`.
 */
export function PhoneField({ id, name, required, inputProps }: PhoneFieldProps) {
  const locale = resolveLocale(useLocale());
  const listId = useId();
  const countries = useCountries(locale);
  const [iso, setIso] = useState<CountryCode>(defaultCountry(locale));
  const [digits, setDigits] = useState("");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapper = useRef<HTMLDivElement>(null);

  const country = countries.find((item) => item.iso === iso);
  const formatted = digits ? new AsYouType(iso).input(digits) : "";
  const example = getExampleNumber(iso, examples)?.formatNational() ?? "";
  const parsed = digits ? parsePhoneNumberFromString(`+${getCountryCallingCode(iso)}${digits}`) : undefined;
  const value = digits ? (parsed?.isValid() ? parsed.formatInternational() : `+${getCountryCallingCode(iso)} ${digits}`) : "";

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return countries;
    return countries.filter((item) => item.name.toLowerCase().includes(term) || item.code.includes(term.replace(/^\+?/, "+")));
  }, [countries, query]);

  // Fecha ao clicar fora do seletor.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  function choose(item: Country) {
    setIso(item.iso);
    setOpen(false);
    setQuery("");
    setDigits((current) => current.slice(0, 15));
  }

  function onInput(raw: string) {
    // Quem digita o código (+1, +55…) troca o país automaticamente.
    if (raw.trim().startsWith("+")) {
      const parsedInput = parsePhoneNumberFromString(raw);
      if (parsedInput?.country) {
        setIso(parsedInput.country);
        setDigits(parsedInput.nationalNumber);
        return;
      }
    }
    setDigits(raw.replace(/\D/g, "").slice(0, 15));
  }

  function onListKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      event.preventDefault();
    }
  }

  return (
    <div
      ref={wrapper}
      className="relative mt-2 flex w-full items-stretch rounded-xl border border-border bg-bg/60 transition-colors focus-within:bg-surface focus-within:ring-2 focus-within:ring-brand-dark has-[[aria-invalid=true]]:border-brand-dark"
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={country ? `${country.name} ${country.code}` : "País"}
        onClick={() => setOpen((value) => !value)}
        className="flex shrink-0 items-center gap-2 rounded-l-xl px-3 py-3 text-sm font-medium text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
      >
        <span aria-hidden className={cn("fi h-4 w-6 rounded-sm bg-cover", country && `fi-${country.iso.toLowerCase()}`)} />
        <span aria-hidden>{country?.code}</span>
        <span aria-hidden className="text-fg-muted">▾</span>
      </button>

      <input
        {...inputProps}
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={formatted}
        onChange={(event) => onInput(event.target.value)}
        placeholder={example}
        required={required}
        className={cn(inputClass, "mt-0 min-w-0 flex-1 border-0 bg-transparent focus:bg-transparent focus-visible:ring-0")}
      />
      <input type="hidden" name={name} value={value} />

      {open && (
        <div
          onKeyDown={onListKey}
          className="absolute top-full left-0 z-50 mt-2 flex max-h-72 w-72 flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_16px_40px_-12px_rgba(38,38,38,0.25)]"
        >
          <input
            autoFocus
            aria-label={locale === "en-US" ? "Search country" : "Buscar país"}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={locale === "en-US" ? "Search country or code" : "Buscar país ou código"}
            className="border-b border-border bg-transparent px-4 py-3 text-sm text-fg placeholder:text-fg-muted focus-visible:outline-none"
          />
          <ul id={listId} role="listbox" className="overflow-y-auto py-1">
            {visible.map((item) => (
              <li key={item.iso} role="option" aria-selected={item.iso === iso}>
                <button
                  type="button"
                  onClick={() => choose(item)}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-fg hover:bg-bg focus-visible:bg-bg focus-visible:outline-none",
                    item.iso === iso && "font-semibold",
                  )}
                >
                  <span aria-hidden className={cn("fi h-4 w-6 shrink-0 rounded-sm bg-cover", `fi-${item.iso.toLowerCase()}`)} />
                  <span className="flex-1 truncate">{item.name}</span>
                  <span className="text-fg-muted tabular-nums">{item.code}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Lista de países com nome no idioma da página (o próprio navegador traduz os nomes). */
function useCountries(locale: Locale): Country[] {
  return useMemo(() => {
    const names = new Intl.DisplayNames([displayTag[locale]], { type: "region" });
    return getCountries()
      .map((iso) => ({ iso, code: `+${getCountryCallingCode(iso)}`, name: names.of(iso) ?? iso }))
      .sort((a, b) => a.name.localeCompare(b.name, displayTag[locale]));
  }, [locale]);
}
