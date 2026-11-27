import type { SupabaseClient } from "@supabase/supabase-js";
import { createDemoClient } from "@/lib/demo/database";
import type { Database } from "./types";

// Versão de demonstração: não há Supabase. O "cliente" é o banco de demo
// (lib/demo/database.ts), que lê content/demo/*.json e guarda as alterações do
// admin só no navegador do visitante. O tipo continua o do supabase-js para o
// resto do código (consultas tipadas) não precisar mudar; nada dele roda.

let client: SupabaseClient<Database> | undefined;

export function getSupabase(): SupabaseClient<Database> {
  client ??= createDemoClient() as unknown as SupabaseClient<Database>;
  return client;
}
