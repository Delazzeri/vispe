// Consulta durante o build (páginas pré-renderizadas). Nesta demonstração o
// "banco" é local (lib/demo/database.ts); se a consulta falhar, o build para
// com a causa em vez de gerar páginas vazias em silêncio.

type QueryResult<T> = { data: T | null; error: { message: string } | null };

export async function buildQuery<T>(label: string, run: () => PromiseLike<QueryResult<T>>): Promise<T> {
  const { data, error } = await run();
  if (error || !data) throw new Error(`[${label}] Falha ao ler o banco de demonstração: ${error?.message ?? "resposta vazia"}.`);
  return data;
}
