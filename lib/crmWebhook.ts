/**
 * Entrega de um formulário ao CRM (Fluo), sempre a partir do servidor.
 *
 * O navegador fala só com as rotas /api do próprio site. Quem fala com a Fluo é o servidor.
 * Assim não há CORS, o endereço do webhook não aparece no código da página, e dá para
 * conferir a resposta antes de dizer ao visitante que deu certo.
 *
 * Nunca importar este arquivo num componente "use client".
 */

const TIMEOUT_MS = 8000;

export type CrmResult = { ok: true } | { ok: false; reason: string };

export async function sendToCrm(
  webhookUrl: string | undefined,
  payload: Record<string, unknown>
): Promise<CrmResult> {
  if (!webhookUrl) return { ok: false, reason: "endereço do webhook não configurado" };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return res.ok ? { ok: true } : { ok: false, reason: `HTTP ${res.status}` };
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return { ok: false, reason: timedOut ? "tempo esgotado" : "falha de conexão" };
  }
}
