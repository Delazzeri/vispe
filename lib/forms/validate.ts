// Regras comuns de validação dos formulários (rodam no navegador).

import { isValidPhoneNumber } from "libphonenumber-js/max";

export function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/**
 * Telefone internacional válido para o país (o campo manda sempre "+código número").
 * Sem "+", não é um número internacional: recusa.
 */
export const isPhone = (value: string) => value.startsWith("+") && isValidPhoneNumber(value);
