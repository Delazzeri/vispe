// Envio dos formulários. No site original, cada formulário grava numa aba de
// uma planilha do Google (Apps Script) e vira conversão nos pixels de anúncio.
// Nesta versão de demonstração nada sai do navegador: a validação continua
// (lib/forms/*), e o envio sempre responde "unavailable", que mostra o aviso
// de demonstração (textos `unavailable` em content/).

// "lp": formulários das landing pages.
export type SheetName = "diagnostico" | "franquia" | "materiais" | "carreiras" | "lp";

export type FormValues = Record<string, string>;

/** sent: gravou na planilha · unavailable: não enviado (sempre, na demonstração). */
export type SubmitResult = "sent" | "unavailable";

/** Campos de texto do FormData (ignora arquivos e o honeypot); múltiplos valores viram "a; b". */
export function formValues(formData: FormData, omit: readonly string[] = []): FormValues {
  const values: FormValues = {};
  for (const key of new Set(formData.keys())) {
    if (omit.includes(key)) continue;
    const all = formData.getAll(key).filter((v): v is string => typeof v === "string");
    if (all.length) values[key] = all.map((v) => v.trim()).join("; ");
  }
  return values;
}

/** Demonstração: simula o tempo de envio e não manda nada. */
export async function submitToSheet(sheet: SheetName, values: FormValues): Promise<SubmitResult> {
  void sheet;
  void values;
  await new Promise((resolve) => setTimeout(resolve, 600));
  return "unavailable";
}
