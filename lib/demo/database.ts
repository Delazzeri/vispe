// Banco de demonstração: substitui o Supabase nesta versão de portfólio.
//
// Implementa só a parte da API do supabase-js que o site e o admin usam
// (from().select().eq()…, insert/update/delete, storage, auth e rpc), sobre os
// dados de content/demo/<tabela>.json — cópia do conteúdo publicado do site.
//
// - No build (servidor): só leitura do seed.
// - No navegador: cada tabela alterada fica no localStorage do visitante
//   (prefixo `vispe-demo:`); nada sai do navegador. "Restaurar dados da demo"
//   no admin apaga essas chaves (resetDemoData).
// Cada tabela é carregada com import() sob demanda, para nenhuma página levar
// no JS o conteúdo de tabelas que não usa.

type Row = Record<string, unknown>;
type DemoError = { message: string; code?: string; details?: string; hint?: string };
type Result = { data: unknown; error: DemoError | null; count: number | null; status: number; statusText: string };

const prefix = "vispe-demo:";
export const demoUserId = "00000000-0000-4000-8000-00000000d3e0";

const seeds: Record<string, () => Promise<{ default: unknown }>> = {
  articles: () => import("@/content/demo/articles.json"),
  case_studies: () => import("@/content/demo/case_studies.json"),
  ceo_column_posts: () => import("@/content/demo/ceo_column_posts.json"),
  landing_pages: () => import("@/content/demo/landing_pages.json"),
  material_formats: () => import("@/content/demo/material_formats.json"),
  materials: () => import("@/content/demo/materials.json"),
  popups: () => import("@/content/demo/popups.json"),
  popup_daily_stats: () => import("@/content/demo/popup_daily_stats.json"),
  admin_audit_log: () => import("@/content/demo/admin_audit_log.json"),
  profiles: () => import("@/content/demo/profiles.json"),
};

/** Tabelas com slug único (mensagem igual à do Postgres: o admin reconhece o "<tabela>_slug_key"). */
const uniqueSlug = new Set(["articles", "case_studies", "ceo_column_posts", "landing_pages", "materials", "material_formats"]);
/** Tabelas que gravam no registro de atividades, como os triggers do banco real. */
const audited = new Set(["articles", "materials", "material_formats", "landing_pages", "popups", "case_studies", "ceo_column_posts"]);

const isBrowser = () => typeof window !== "undefined";

function storageGet(key: string): string | null {
  try {
    return isBrowser() ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function storageSet(key: string, value: string): boolean {
  try {
    if (!isBrowser()) return false;
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    // Sem espaço ou armazenamento bloqueado: a alteração vale só até recarregar a página.
    return false;
  }
}

const clone = <T>(value: T): T => (value === undefined ? value : (JSON.parse(JSON.stringify(value)) as T));
const isRow = (value: unknown): value is Row => typeof value === "object" && value !== null && !Array.isArray(value);

// ── Tabelas ──────────────────────────────────────────────────────────────────

const tables = new Map<string, Row[]>();

async function loadTable(name: string): Promise<Row[]> {
  const loaded = tables.get(name);
  if (loaded) return loaded;
  const saved = storageGet(prefix + name);
  let rows: Row[] | undefined;
  if (saved) {
    try {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) rows = parsed.filter(isRow);
    } catch {
      // Dado salvo corrompido: volta ao seed.
    }
  }
  if (!rows) {
    const seed = seeds[name];
    const loaded = seed ? await seed() : { default: [] };
    rows = Array.isArray(loaded.default) ? clone(loaded.default.filter(isRow)) : [];
  }
  tables.set(name, rows);
  return rows;
}

function saveTable(name: string) {
  const rows = tables.get(name);
  if (rows) storageSet(prefix + name, JSON.stringify(rows));
  // Pop-up editado no admin aparece no site já na próxima página (sem esperar o cache de lib/popups/client.ts).
  if (name === "popups") {
    try {
      window.sessionStorage.removeItem("vispe_popups_cache_v2");
    } catch {
      // Sem sessionStorage: não há cache.
    }
  }
}

/** Apaga tudo o que o visitante alterou e volta ao conteúdo original da demo. */
export function resetDemoData() {
  if (!isBrowser()) return;
  try {
    for (const key of Object.keys(window.localStorage)) if (key.startsWith(prefix)) window.localStorage.removeItem(key);
    window.sessionStorage.clear();
  } catch {
    // Armazenamento bloqueado: não há nada salvo.
  }
  tables.clear();
}

// ── select: colunas, apelidos, JSON (en->>title) e o embed de material_formats ─

function splitTopLevel(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of text) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (char === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

/** Chave estrangeira usada nos embeds (só materials → material_formats). */
const relations: Record<string, Record<string, { column: string; references: string }>> = {
  materials: { material_formats: { column: "format", references: "slug" } },
};

async function project(table: string, rows: Row[], columns: string): Promise<Row[]> {
  const items = splitTopLevel(columns);
  if (items.length === 1 && items[0] === "*") return rows.map((row) => clone(row));
  const result: Row[] = rows.map(() => ({}));
  for (const item of items) {
    const aliasMatch = item.match(/^([a-z_][a-z0-9_]*):(.+)$/i);
    const alias = aliasMatch?.[1];
    const expression = (aliasMatch?.[2] ?? item).trim();
    const embed = expression.match(/^([a-z_][a-z0-9_]*)\((.*)\)$/i);
    if (embed) {
      const [, target, inner] = embed;
      const relation = relations[table]?.[target];
      const targetRows = await loadTable(target);
      rows.forEach((row, index) => {
        const match = relation ? targetRows.find((candidate) => candidate[relation.references] === row[relation.column]) : undefined;
        result[index][alias ?? target] = match ? projectSync([match], inner)[0] : null;
      });
      continue;
    }
    if (expression === "*") {
      rows.forEach((row, index) => Object.assign(result[index], clone(row)));
      continue;
    }
    const json = expression.match(/^([a-z_][a-z0-9_]*)(->>?)([a-z_][a-z0-9_]*)$/i);
    rows.forEach((row, index) => {
      if (json) {
        const [, column, arrow, key] = json;
        const source = row[column];
        const value = isRow(source) ? source[key] : undefined;
        result[index][alias ?? key] =
          value === undefined || value === null ? null : arrow === "->>" && typeof value !== "string" ? JSON.stringify(value) : clone(value);
      } else {
        result[index][alias ?? expression] = clone(row[expression] ?? null);
      }
    });
  }
  return result;
}

function projectSync(rows: Row[], columns: string): Row[] {
  const items = splitTopLevel(columns);
  return rows.map((row) => {
    if (items.includes("*")) return clone(row);
    return Object.fromEntries(items.map((item) => [item, clone(row[item] ?? null)]));
  });
}

// ── Consulta ─────────────────────────────────────────────────────────────────

type Comparable = string | number | boolean;

function compare(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b));
}

const comparable = (value: unknown): value is Comparable =>
  typeof value === "string" || typeof value === "number" || typeof value === "boolean";

function slugError(table: string): DemoError {
  return { code: "23505", message: `duplicate key value violates unique constraint "${table}_slug_key"` };
}

function defaults(table: string, rows: Row[]): Row {
  const now = new Date().toISOString();
  const base: Row = { created_at: now };
  if (table === "material_formats") return { ...base, name_en: "", sort_order: rows.length };
  if (table === "admin_audit_log" || table === "popup_daily_stats") return base;
  base.id = crypto.randomUUID();
  base.updated_at = now;
  if (table === "case_studies") {
    const numbers = rows.map((row) => (typeof row.number === "number" ? row.number : 0));
    base.number = Math.max(0, ...numbers) + 1;
  }
  return base;
}

function label(row: Row): string {
  for (const key of ["title", "name", "slug", "id"]) if (typeof row[key] === "string" && row[key]) return String(row[key]);
  return "";
}

async function audit(entity: string, action: "insert" | "update" | "delete", row: Row, changed: string[], before: Row | null) {
  if (!audited.has(entity)) return;
  const log = await loadTable("admin_audit_log");
  const ids = log.map((entry) => (typeof entry.id === "number" ? entry.id : 0));
  log.push({
    id: Math.max(0, ...ids) + 1,
    at: new Date().toISOString(),
    actor_id: demoUserId,
    actor_email: currentSession()?.user.email ?? "demo@example.com",
    action,
    entity,
    record_id: String(row.id ?? row.slug ?? ""),
    record_label: label(row),
    changed_fields: changed,
    before: before ? clone(before) : null,
  });
  saveTable("admin_audit_log");
}

class DemoQuery implements PromiseLike<Result> {
  private action: "select" | "insert" | "update" | "delete" = "select";
  private payload: Row | Row[] | undefined;
  private columns: string | undefined;
  private filters: ((row: Row) => boolean)[] = [];
  private orders: { column: string; ascending: boolean; nullsFirst: boolean }[] = [];
  private max: number | undefined;
  private mode: "many" | "single" | "maybe" = "many";
  private countOnly = false;
  private readonly table: string;

  constructor(table: string) {
    this.table = table;
  }

  select(columns = "*", options?: { count?: string; head?: boolean }) {
    this.columns = columns;
    if (options?.head) this.countOnly = true;
    return this;
  }
  insert(values: Row | Row[]) {
    this.action = "insert";
    this.payload = values;
    return this;
  }
  upsert(values: Row | Row[]) {
    return this.insert(values);
  }
  update(values: Row) {
    this.action = "update";
    this.payload = values;
    return this;
  }
  delete() {
    this.action = "delete";
    return this;
  }
  eq(column: string, value: unknown) {
    this.filters.push((row) => row[column] === value);
    return this;
  }
  neq(column: string, value: unknown) {
    this.filters.push((row) => row[column] !== value);
    return this;
  }
  in(column: string, values: readonly unknown[]) {
    this.filters.push((row) => values.includes(row[column]));
    return this;
  }
  is(column: string, value: unknown) {
    this.filters.push((row) => (row[column] ?? null) === value);
    return this;
  }
  lt(column: string, value: unknown) {
    this.filters.push((row) => comparable(row[column]) && compare(row[column], value) < 0);
    return this;
  }
  lte(column: string, value: unknown) {
    this.filters.push((row) => comparable(row[column]) && compare(row[column], value) <= 0);
    return this;
  }
  gt(column: string, value: unknown) {
    this.filters.push((row) => comparable(row[column]) && compare(row[column], value) > 0);
    return this;
  }
  gte(column: string, value: unknown) {
    this.filters.push((row) => comparable(row[column]) && compare(row[column], value) >= 0);
    return this;
  }
  contains(column: string, values: readonly unknown[]) {
    this.filters.push((row) => {
      const cell = row[column];
      return Array.isArray(cell) && values.every((value) => cell.includes(value));
    });
    return this;
  }
  order(column: string, options?: { ascending?: boolean; nullsFirst?: boolean }) {
    const ascending = options?.ascending ?? true;
    this.orders.push({ column, ascending, nullsFirst: options?.nullsFirst ?? !ascending });
    return this;
  }
  limit(count: number) {
    this.max = count;
    return this;
  }
  single() {
    this.mode = "single";
    return this;
  }
  maybeSingle() {
    this.mode = "maybe";
    return this;
  }

  then<A = Result, B = never>(onFulfilled?: ((value: Result) => A | PromiseLike<A>) | null, onRejected?: ((reason: unknown) => B | PromiseLike<B>) | null): PromiseLike<A | B> {
    return this.execute().then(onFulfilled, onRejected);
  }

  private matches(row: Row) {
    return this.filters.every((filter) => filter(row));
  }

  private sort(rows: Row[]): Row[] {
    return [...rows].sort((a, b) => {
      for (const { column, ascending, nullsFirst } of this.orders) {
        const x = a[column] ?? null;
        const y = b[column] ?? null;
        if (x === y) continue;
        if (x === null) return nullsFirst ? -1 : 1;
        if (y === null) return nullsFirst ? 1 : -1;
        const diff = compare(x, y);
        if (diff !== 0) return ascending ? diff : -diff;
      }
      return 0;
    });
  }

  private async execute(): Promise<Result> {
    const rows = await loadTable(this.table);
    let affected: Row[] = [];

    if (this.action === "insert") {
      const values = Array.isArray(this.payload) ? this.payload : this.payload ? [this.payload] : [];
      for (const value of values) {
        if (uniqueSlug.has(this.table) && rows.some((row) => row.slug === value.slug)) return this.fail(slugError(this.table), 409);
        const row = { ...defaults(this.table, rows), ...clone(value) };
        rows.push(row);
        affected.push(row);
        await audit(this.table, "insert", row, Object.keys(value), null);
      }
      saveTable(this.table);
    } else if (this.action === "update") {
      const changes = clone(this.payload as Row);
      const targets = rows.filter((row) => this.matches(row));
      if (uniqueSlug.has(this.table) && typeof changes.slug === "string") {
        const taken = rows.some((row) => row.slug === changes.slug && !targets.includes(row));
        if (taken) return this.fail(slugError(this.table), 409);
      }
      for (const row of targets) {
        const before = clone(row);
        const changed = Object.keys(changes).filter((key) => JSON.stringify(row[key]) !== JSON.stringify(changes[key]));
        Object.assign(row, changes);
        if ("updated_at" in row && !("updated_at" in changes)) row.updated_at = new Date().toISOString();
        affected.push(row);
        if (changed.length) await audit(this.table, "update", row, changed, before);
      }
      saveTable(this.table);
    } else if (this.action === "delete") {
      const targets = rows.filter((row) => this.matches(row));
      if (this.table === "material_formats") {
        const materials = await loadTable("materials");
        if (targets.some((format) => materials.some((material) => material.format === format.slug)))
          return this.fail({ code: "23503", message: 'update or delete on table "material_formats" violates foreign key constraint' }, 409);
      }
      for (const row of targets) {
        rows.splice(rows.indexOf(row), 1);
        await audit(this.table, "delete", row, [], row);
      }
      affected = targets;
      saveTable(this.table);
    } else {
      affected = this.sort(rows.filter((row) => this.matches(row)));
      if (this.max !== undefined) affected = affected.slice(0, this.max);
    }

    const returning = this.action === "select" || this.columns !== undefined;
    if (this.countOnly) return this.ok(null, affected.length);
    const data = returning ? await project(this.table, affected, this.columns ?? "*") : null;
    if (this.mode === "many") return this.ok(data, data?.length ?? null);
    const list = data ?? [];
    if (list.length > 1 || (this.mode === "single" && list.length === 0)) {
      return this.fail({ code: "PGRST116", message: "JSON object requested, multiple (or no) rows returned" }, 406);
    }
    return this.ok(list[0] ?? null, list.length);
  }

  private ok(data: unknown, count: number | null): Result {
    return { data, error: null, count, status: 200, statusText: "OK" };
  }
  private fail(error: DemoError, status: number): Result {
    return { data: null, error, count: null, status, statusText: "Error" };
  }
}

// ── Storage: arquivo enviado no admin vira data URL guardada no navegador ─────

const filePrefix = `${prefix}file:`;
const memoryFiles = new Map<string, string>();

function readAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Falha ao ler o arquivo."));
    reader.readAsDataURL(file);
  });
}

function storedFile(bucket: string, path: string): string | undefined {
  const key = `${bucket}/${path}`;
  return memoryFiles.get(key) ?? storageGet(filePrefix + key) ?? undefined;
}

function bucket(name: string) {
  return {
    async upload(path: string, file: Blob) {
      if (!isBrowser()) return { data: null, error: { message: "Upload só no navegador." } };
      const url = await readAsDataUrl(file);
      const key = `${name}/${path}`;
      // Arquivo grande demais para o localStorage: vale até recarregar a página.
      if (!storageSet(filePrefix + key, url)) memoryFiles.set(key, url);
      return { data: { path, id: key, fullPath: key }, error: null };
    },
    getPublicUrl(path: string) {
      return { data: { publicUrl: storedFile(name, path) ?? `/media/demo/${name}/${path}` } };
    },
    async createSignedUrl(path: string) {
      const url = storedFile(name, path);
      return url
        ? { data: { signedUrl: url }, error: null }
        : { data: null, error: { message: "os arquivos dos materiais não fazem parte desta demonstração" } };
    },
    async remove(paths: string[]) {
      for (const path of paths) {
        memoryFiles.delete(`${name}/${path}`);
        try {
          if (isBrowser()) window.localStorage.removeItem(`${filePrefix}${name}/${path}`);
        } catch {
          // idem
        }
      }
      return { data: [], error: null };
    },
  };
}

// ── Auth: qualquer e-mail e senha entram como o usuário da demo ──────────────

type DemoSession = { access_token: string; user: { id: string; email: string; role: string; aud: string } };
type AuthListener = (event: string, session: DemoSession | null) => void;
const sessionKey = `${prefix}session`;
const listeners = new Set<AuthListener>();

function currentSession(): DemoSession | null {
  const saved = storageGet(sessionKey);
  if (!saved) return null;
  try {
    const parsed: unknown = JSON.parse(saved);
    return isRow(parsed) && isRow(parsed.user) ? (parsed as DemoSession) : null;
  } catch {
    return null;
  }
}

const auth = {
  async getSession() {
    return { data: { session: currentSession() }, error: null };
  },
  async getUser() {
    return { data: { user: currentSession()?.user ?? null }, error: null };
  },
  async signInWithPassword({ email, password }: { email: string; password: string }) {
    if (!email.trim() || !password) return { data: { session: null, user: null }, error: { message: "Informe e-mail e senha.", status: 400 } };
    const session: DemoSession = {
      access_token: "demo",
      user: { id: demoUserId, email: email.trim(), role: "authenticated", aud: "authenticated" },
    };
    storageSet(sessionKey, JSON.stringify(session));
    listeners.forEach((listener) => listener("SIGNED_IN", session));
    return { data: { session, user: session.user }, error: null };
  },
  async signOut() {
    try {
      if (isBrowser()) window.localStorage.removeItem(sessionKey);
    } catch {
      // idem
    }
    listeners.forEach((listener) => listener("SIGNED_OUT", null));
    return { error: null };
  },
  onAuthStateChange(listener: AuthListener) {
    listeners.add(listener);
    return { data: { subscription: { unsubscribe: () => listeners.delete(listener) } } };
  },
};

// ── rpc: contagem dos pop-ups (track_popup) ──────────────────────────────────

async function rpc(name: string, args: Row) {
  if (name !== "track_popup") return { data: null, error: { message: `Função ${name} indisponível na demo.` } };
  const stats = await loadTable("popup_daily_stats");
  const day = new Date().toISOString().slice(0, 10);
  let row = stats.find((stat) => stat.popup_id === args.p_popup && stat.day === day);
  if (!row) {
    row = { popup_id: args.p_popup, day, views: 0, clicks: 0, closes: 0 };
    stats.push(row);
  }
  const column = args.p_event === "view" ? "views" : args.p_event === "click" ? "clicks" : "closes";
  row[column] = (typeof row[column] === "number" ? row[column] : 0) + 1;
  saveTable("popup_daily_stats");
  return { data: null, error: null };
}

export function createDemoClient() {
  return {
    from: (table: string) => new DemoQuery(table),
    rpc,
    auth,
    storage: { from: bucket },
    functions: {
      async invoke() {
        return { data: null, error: { name: "FunctionsFetchError", message: "Funções no servidor não fazem parte desta demonstração." } };
      },
    },
  };
}
