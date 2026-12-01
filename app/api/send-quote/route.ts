// app/api/send-quote/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { checkIsBot } from "@/lib/botDetection";
import { sendToCrm } from "@/lib/crmWebhook";
import { SERVICES, formatSourcePage } from "@/lib/quoteForm";

interface QuoteRequestBody {
  name: string;
  company?: string;
  role?: string;
  email: string;
  phone: string;
  channels?: string;
  message?: string;
  service?: string;
  source_page?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  honeypot?: string; // Campo invisível para detectar bots
}

function validateBody(body: QuoteRequestBody): string | null {
  if (!body.name || body.name.trim().length < 2)
    return "Nome deve ter pelo menos 2 caracteres.";
  if (!body.company || body.company.trim().length < 2)
    return "Informe o nome da empresa.";
  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
    return "E-mail inválido.";
  const phoneDigits = (body.phone || "").replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15)
    return "Telefone inválido.";
  if (!(SERVICES as readonly string[]).includes(body.service || ""))
    return "Escolha o serviço de interesse.";
  return null;
}

/** O visitante escreve o que quiser nos campos: sem isto, viraria HTML dentro do e-mail. */
function escapeHtml(value: string | undefined): string {
  return (value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Tempo máximo da função na Vercel, em segundos: dá folga para o CRM e o e-mail responderem.
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
  
    //  VERIFICAÇÃO DE RATE LIMITING
    const clientIp = getClientIp(req.headers);
    const rateLimitResult = checkRateLimit(clientIp, {
      maxRequests: 5, // 5 requisições máximo
      windowMs: 60 * 60 * 1000, // por 1 hora
    });

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Limite de requisições excedido. Tente novamente em ${Math.ceil((rateLimitResult.resetAt.getTime() - Date.now()) / 60000)} minutos.`,
          resetAt: rateLimitResult.resetAt.toISOString(),
        },
        { status: 429 } // Too Many Requests
      );
    }

    // PARSE E VALIDAÇÃO BÁSICA DO CORPO
    let body: QuoteRequestBody;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Corpo da requisição inválido." },
        { status: 400 }
      );
    }


    // VERIFICAÇÃO DE BOT

    const botCheck = checkIsBot(req.headers, body);
    if (botCheck.isBot) {
      console.warn(
        ` Possível bot detectado de IP ${clientIp}:`,
        botCheck.reasons
      );
      return NextResponse.json(
        {
          success: false,
          error: "Sua requisição foi bloqueada por suspeita de automação. Se você é um usuário real, verifique se está preenchendo o formulário corretamente.",
        },
        { status: 403 } // Forbidden
      );
    }

    // Se suspicionScore > 40 (mas não definitivamente um bot), registrar mas permitir
    if (botCheck.suspicionScore > 40 && botCheck.suspicionScore < 60) {
      console.warn(
        ` Requisição suspeita de IP ${clientIp} (score: ${botCheck.suspicionScore}):`,
        botCheck.reasons
      );
    }

    const trimmed: QuoteRequestBody = {
      name:            body.name?.trim(),
      company:         body.company?.trim()        || "",
      role:            body.role?.trim()            || "",
      email:           body.email?.trim().toLowerCase(),
      phone:           body.phone?.trim(),
      channels:        body.channels?.trim()        || "",
      message:         body.message?.trim()         || "",
      service:         body.service?.trim()         || "",
      source_page:     formatSourcePage(body.source_page, req.headers.get("referer")),
      utm_source:      body.utm_source?.trim()      || "",
      utm_medium:      body.utm_medium?.trim()      || "",
      utm_campaign:    body.utm_campaign?.trim()    || "",
      utm_term:        body.utm_term?.trim()        || "",
      utm_content:     body.utm_content?.trim()     || "",
    };

    const validationError = validateBody(trimmed);
    if (validationError) {
      return NextResponse.json({ success: false, error: validationError }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_APP_PASSWORD,
      },
    });

    // ── 1. CRM (Fluo), pelo servidor ────────────────────────────────────────
    // Vai primeiro e com a resposta conferida: se falhar, o e-mail interno avisa.
    const crm = await sendToCrm(process.env.FLUO_WEBHOOK_ORCAMENTO, {
      nome:            trimmed.name,
      email:           trimmed.email,
      telefone:        trimmed.phone,
      empresa:         trimmed.company,
      cargo:           trimmed.role,
      servico:         trimmed.service,
      canal_preferido: trimmed.channels,
      mensagem:        trimmed.message,
      pagina_origem:   trimmed.source_page,
      utm_source:      trimmed.utm_source,
      utm_medium:      trimmed.utm_medium,
      utm_campaign:    trimmed.utm_campaign,
      utm_term:        trimmed.utm_term,
      utm_content:     trimmed.utm_content,
    });
    if (!crm.ok) console.error(`Formulário não entrou no CRM: ${crm.reason}`);

    // ── 2. E-mails ──────────────────────────────────────────────────────────
    const safe = {
      name:         escapeHtml(trimmed.name),
      company:      escapeHtml(trimmed.company),
      role:         escapeHtml(trimmed.role),
      email:        escapeHtml(trimmed.email),
      phone:        escapeHtml(trimmed.phone),
      message:      escapeHtml(trimmed.message),
      channels:     escapeHtml(trimmed.channels) || "—",
      service:      escapeHtml(trimmed.service),
      source_page:  escapeHtml(trimmed.source_page),
      utm_source:   escapeHtml(trimmed.utm_source),
      utm_medium:   escapeHtml(trimmed.utm_medium),
      utm_campaign: escapeHtml(trimmed.utm_campaign),
      utm_term:     escapeHtml(trimmed.utm_term),
      utm_content:  escapeHtml(trimmed.utm_content),
    };

    // ── E-mail interno ──────────────────────────────────────────────────────
    const internalMailOptions = {
      from:    `"Formulário do Site" <${process.env.SMTP_EMAIL}>`,
      to:      `contato@tecnoiso.com, mclsouza1613ad@gmail.com`,
      replyTo: trimmed.email,
      subject: `${crm.ok ? "" : "[NÃO ENTROU NO CRM] "}📋 Nova solicitação de ${trimmed.service} – ${trimmed.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #c0392b, #e74c3c); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Nova Solicitação de ${safe.service}</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0;">Recebido pelo site tecnoiso.com</p>
          </div>
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #eee;">
            <table style="width: 100%; border-collapse: collapse;">

              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; width: 160px;">
                  <strong style="color: #555;">👤 Nome</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #222;">${safe.name}</td>
              </tr>

              ${safe.company ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <strong style="color: #555;">🏢 Empresa</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #222;">${safe.company}</td>
              </tr>` : ""}

              ${safe.role ? `
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <strong style="color: #555;">💼 Cargo</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #222;">${safe.role}</td>
              </tr>` : ""}

              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <strong style="color: #555;">📧 E-mail</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <a href="mailto:${safe.email}" style="color: #c0392b;">${safe.email}</a>
                </td>
              </tr>

              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <strong style="color: #555;">📞 Telefone</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <a href="tel:${safe.phone.replace(/\D/g, "")}" style="color: #c0392b;">${safe.phone}</a>
                </td>
              </tr>

              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <strong style="color: #555;">📄 Página de origem</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #222;">${safe.source_page}</td>
              </tr>

              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <strong style="color: #555;">📌 Serviço de interesse</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <span style="background:#fdecea; color:#c0392b; font-weight:700; padding:3px 10px; border-radius:4px; font-size:13px;">
                    ${safe.service}
                  </span>
                </td>
              </tr>


              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                  <strong style="color: #555;">📡 Canal preferido</strong>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #222;">${safe.channels}</td>
              </tr>

            </table>

            ${safe.message ? `
            <div style="margin-top: 20px;">
              <strong style="color: #555;">💬 Mensagem:</strong>
              <div style="background: white; border-left: 4px solid #c0392b; padding: 16px; margin-top: 10px; border-radius: 4px; color: #333; line-height: 1.6;">
                ${safe.message.replace(/\n/g, "<br>")}
              </div>
            </div>` : ""}

            ${(safe.utm_source || safe.utm_medium || safe.utm_campaign) ? `
            <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #eee;">
              <strong style="color: #aaa; font-size: 12px;">UTMs</strong>
              <p style="margin: 4px 0; font-size: 12px; color: #aaa;">
                Source: ${safe.utm_source || "—"} &nbsp;|&nbsp;
                Medium: ${safe.utm_medium || "—"} &nbsp;|&nbsp;
                Campaign: ${safe.utm_campaign || "—"}
                ${safe.utm_term    ? ` | Term: ${safe.utm_term}`       : ""}
                ${safe.utm_content ? ` | Content: ${safe.utm_content}` : ""}
              </p>
            </div>` : ""}

          </div>
        </div>
      `,
    };

    // ── E-mail de confirmação ao cliente ────────────────────────────────────
    const clientMailOptions = {
      from:    `"Tecnoiso" <${process.env.SMTP_EMAIL}>`,
      to:      trimmed.email,
      subject: "✅ Recebemos sua mensagem – Tecnoiso",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #c0392b, #e74c3c); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Mensagem Recebida!</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0;">Obrigado por entrar em contato com a Tecnoiso</p>
          </div>
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #eee;">
            <p style="color: #333; font-size: 16px;">Olá, <strong>${safe.name}</strong>!</p>
            <p style="color: #555; line-height: 1.6;">
              Recebemos sua solicitação e entraremos em contato pelo canal de sua preferência em breve.
              Nossa equipe responde em até <strong>1 dia útil</strong>.
            </p>

            <div style="background: white; border: 1px solid #eee; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <h3 style="color: #c0392b; margin: 0 0 16px;">Resumo do seu contato:</h3>
              <p style="margin: 6px 0; color: #555;"><strong>Nome:</strong> ${safe.name}</p>
              ${safe.company ? `<p style="margin: 6px 0; color: #555;"><strong>Empresa:</strong> ${safe.company}</p>` : ""}
              ${safe.role    ? `<p style="margin: 6px 0; color: #555;"><strong>Cargo:</strong> ${safe.role}</p>`    : ""}
              <p style="margin: 6px 0; color: #555;"><strong>E-mail:</strong> ${safe.email}</p>
              <p style="margin: 6px 0; color: #555;"><strong>Telefone:</strong> ${safe.phone}</p>
              <p style="margin: 6px 0; color: #555;"><strong>Serviço solicitado:</strong> ${safe.service}</p>
              <p style="margin: 6px 0; color: #555;"><strong>Canal preferido:</strong> ${safe.channels}</p>
            </div>

            <p style="color: #555; line-height: 1.6;">
              Se precisar de atendimento imediato, ligue para
              <a href="tel:4734383175" style="color: #c0392b; font-weight: bold;">(47) 3438-3175</a>.
            </p>

            <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
            <p style="color: #999; font-size: 13px; text-align: center; margin: 0;">
              Tecnoiso – R. Dona Emma, 1541 – Floresta, Joinville – SC<br>
              Segunda à Sexta: 07:42 às 17:30
            </p>
          </div>
        </div>
      `,
    };

    const [internalMail, clientMail] = await Promise.allSettled([
      transporter.sendMail(internalMailOptions),
      transporter.sendMail(clientMailOptions),
    ]);
    if (internalMail.status === "rejected") console.error("E-mail interno não enviado:", internalMail.reason);
    if (clientMail.status === "rejected") console.error("E-mail de confirmação não enviado:", clientMail.reason);

    // O contato só conta como recebido se chegou a pelo menos um lugar da empresa.
    if (!crm.ok && internalMail.status === "rejected") {
      return NextResponse.json(
        { success: false, error: "Não conseguimos registrar o seu contato. Tente novamente ou ligue para (47) 3438-3175." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro no formulário de orçamento:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno. Tente novamente ou ligue para (47) 3438-3175." },
      { status: 500 }
    );
  }
}