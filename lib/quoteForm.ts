/**
 * Opções do formulário padrão de orçamento.
 * Usado pela tela (components/QuoteForm.tsx) e pela rota (app/api/send-quote).
 *
 * Os textos precisam ser IGUAIS aos das listas da Fluo ("Serviços de Interesse" e
 * "Como prefere contato"). Texto diferente não entra no campo do CRM.
 */

export const SERVICES = [
  "Calibração",
  "Certificação",
  "Manutenção",
  "NR13",
  "Automação",
  "Treinamentos",
  "Gerenciamento Metrológico",
  "Locação",
  "Suporte Logístico",
  "Venda de Equipamentos",
] as const;

export type Service = (typeof SERVICES)[number];

export const CHANNELS = [
  "Whatsapp mensagem",
  "Whatsapp voz",
  "E-mail",
  "Ligação telefônica",
] as const;

export type Channel = (typeof CHANNELS)[number];

const PAGE_NAMES: Record<string, string> = {
  "/": "Home",
  "/servicos": "Serviços",
  "/servicos/calibracao": "Calibração",
  "/servicos/certificacao": "Certificação",
  "/servicos/gerenciamento": "Gerenciamento",
  "/servicos/locacao": "Locação",
  "/servicos/logistica": "Logística",
  "/servicos/manutencao": "Manutenção",
  "/servicos/nr13": "NR-13",
  "/servicos/treinamentos": "Treinamentos",
  "/servicos/vendas": "Vendas",
  "/indicacao-tecnicos": "Indicação dos técnicos",
};

/**
 * Página de onde o formulário saiu, no formato "Calibração (/servicos/calibracao)".
 * Se a tela não mandar, usa o endereço que o próprio navegador informa (referer).
 */
export function formatSourcePage(sourcePage?: string, referer?: string | null): string {
  let path = typeof sourcePage === "string" ? sourcePage.trim() : "";
  if (!path.startsWith("/") && referer) {
    try { path = new URL(referer).pathname; } catch { path = ""; }
  }
  if (!path.startsWith("/")) return "Não informada";
  path = path.split(/[?#]/)[0].slice(0, 200);
  if (path.length > 1) path = path.replace(/\/+$/, "");
  const name = PAGE_NAMES[path];
  return name ? `${name} (${path})` : path;
}
