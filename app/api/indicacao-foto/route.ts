import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

/**
 * Recebe UMA foto da indicação dos técnicos e guarda no imgbb, a partir do servidor.
 * A chave fica em IMGBB_API_KEY: não aparece no navegador nem no código.
 *
 * A Vercel recusa corpo acima de 4,5 MB. Por isso a página reduz a foto antes de enviar.
 */

const MAX_BYTES = 4 * 1024 * 1024;
const TIMEOUT_MS = 20000;

function fail(status: number, error: string) {
  return NextResponse.json({ success: false, error }, { status });
}

/** Confere pelo conteúdo. O nome e o tipo informados pelo navegador podem mentir. */
function isImage(b: Uint8Array): boolean {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.subarray(from, to));
  if (b.length < 12) return false;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return true;                   // JPEG
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return true;                            // PNG
  return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";                           // WebP
}

/** Só a própria página pode usar a rota. */
function isSameSite(req: NextRequest): boolean {
  const source = req.headers.get("origin") || req.headers.get("referer");
  if (!source) return false;
  try {
    return new URL(source).host === req.headers.get("host");
  } catch {
    return false;
  }
}

// Tempo máximo da função na Vercel, em segundos: dá folga para o CRM e o e-mail responderem.
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  if (!isSameSite(req)) return fail(403, "Origem não permitida.");

  // Contagem separada da indicação: uma indicação pode levar várias fotos.
  const limit = checkRateLimit(`foto:${getClientIp(req.headers)}`, {
    maxRequests: 100,
    windowMs: 60 * 60 * 1000,
  });
  if (!limit.allowed) return fail(429, "Muitas fotos enviadas. Tente mais tarde.");

  if (Number(req.headers.get("content-length") || 0) > MAX_BYTES + 64 * 1024)
    return fail(413, "Foto muito grande.");

  let photo: FormDataEntryValue | null = null;
  try {
    photo = (await req.formData()).get("foto");
  } catch {
    return fail(400, "Envio inválido.");
  }
  if (!photo || typeof photo === "string") return fail(400, "Nenhuma foto recebida.");
  if (photo.size > MAX_BYTES) return fail(413, "Foto muito grande.");
  if (!isImage(new Uint8Array(await photo.slice(0, 12).arrayBuffer())))
    return fail(415, "O arquivo não é uma foto JPG, PNG ou WebP.");

  const key = process.env.IMGBB_API_KEY;
  if (!key) {
    console.error("Foto da indicação não enviada: IMGBB_API_KEY não configurada");
    return fail(502, "Não foi possível guardar a foto.");
  }

  try {
    const form = new FormData();
    form.append("image", photo, "indicacao.jpg");
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const json = await res.json().catch(() => null);
    const url = json?.data?.url;
    if (!res.ok || !json?.success || typeof url !== "string" || !url.startsWith("https://"))
      throw new Error(`HTTP ${res.status}`);
    return NextResponse.json({ success: true, url });
  } catch (error) {
    // A mensagem não leva o endereço, porque nele está a chave.
    const reason = error instanceof Error && /^HTTP \d+$/.test(error.message) ? error.message : "falha de conexão";
    console.error(`Foto da indicação não enviada: ${reason}`);
    return fail(502, "Não foi possível guardar a foto.");
  }
}
