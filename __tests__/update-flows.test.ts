import { NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { POST as sendQuote } from "@/app/api/send-quote/route";
import { POST as sendIndication } from "@/app/api/indicacao-tecnicos/route";
import { POST as uploadIndicationPhoto } from "@/app/api/indicacao-foto/route";
import { sendToCrm } from "@/lib/crmWebhook";
import { formatSourcePage } from "@/lib/quoteForm";
import { getUtmParams } from "@/lib/utm";
import { resetAllRateLimits } from "@/lib/rateLimit";

jest.mock("nodemailer", () => ({
  __esModule: true,
  default: {
    createTransport: jest.fn(),
  },
}));

jest.mock("@/lib/crmWebhook", () => ({
  sendToCrm: jest.fn(),
}));

const mockedSendToCrm = jest.mocked(sendToCrm);
const mockedCreateTransport = nodemailer.createTransport as jest.Mock;
const mockedSendMail = jest.fn();

const environmentKeys = [
  "SMTP_EMAIL",
  "SMTP_APP_PASSWORD",
  "FLUO_WEBHOOK_ORCAMENTO",
  "FLUO_WEBHOOK_INDICACAO",
  "IMGBB_API_KEY",
] as const;
const originalEnvironment = new Map(
  environmentKeys.map((key) => [key, process.env[key]])
);

const requestHeaders = {
  "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0",
  accept: "application/json",
  "accept-language": "pt-BR,pt;q=0.9",
  referer: "https://tecnoiso.example/indicacao-tecnicos",
  "x-forwarded-for": "203.0.113.10",
};

function jsonRequest(path: string, body: Record<string, unknown>): NextRequest {
  return new NextRequest(`http://localhost:3000${path}`, {
    method: "POST",
    headers: {
      ...requestHeaders,
      "content-type": "application/json",
      host: "localhost:3000",
    },
    body: JSON.stringify(body),
  });
}

function quoteBody(overrides: Record<string, unknown> = {}) {
  return {
    name: "Contato de Teste",
    company: "Empresa de Teste",
    role: "Qualidade",
    email: "teste@example.com",
    phone: "47912345678",
    channels: "E-mail",
    message: "Solicito informações sobre calibração.",
    service: "Calibração",
    source_page: "/",
    utm_source: "teste",
    utm_medium: "teste",
    utm_campaign: "validacao",
    website_url: "",
    ...overrides,
  };
}

function indicationBody(overrides: Record<string, unknown> = {}) {
  return {
    tecnico: "Henrique Pedroso de Souza",
    data_visita: "2026-12-01",
    empresa: "TESTE TECNOISO",
    cnpj: "",
    nome_contato: "Contato de Teste",
    cargo_contato: "Qualidade",
    telefone: "47912345678",
    email: "teste@example.com",
    tipo_oportunidade: "Outro",
    descricao: "Registro de teste da indicação.",
    arquivo_url: "https://images.example/teste.jpg",
    arquivos_urls: "https://images.example/teste.jpg",
    source_page: "/indicacao-tecnicos",
    ...overrides,
  };
}

const validPng = Uint8Array.from([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82,
  0, 0, 0, 32, 0, 0, 0, 32, 8, 2, 0, 0, 0, 252, 24, 237, 163,
  0, 0, 0, 61, 73, 68, 65, 84, 120, 156, 99, 184, 163, 161, 129,
  21, 125, 197, 1, 72, 85, 207, 48, 106, 193, 168, 5, 67, 192, 2,
  106, 25, 132, 75, 253, 168, 5, 163, 22, 12, 5, 11, 104, 158, 209,
  70, 45, 24, 181, 96, 8, 88, 64, 243, 140, 54, 106, 193, 168, 5,
  26, 131, 222, 2, 0, 179, 167, 22, 121, 249, 99, 139, 118, 0, 0,
  0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
]);

function photoRequest(
  origin = "http://localhost:3000",
  photoBytes: Uint8Array = validPng
): NextRequest {
  const form = new FormData();
  form.append("foto", new Blob([photoBytes], { type: "image/png" }), "teste.png");
  return new NextRequest("http://localhost:3000/api/indicacao-foto", {
    method: "POST",
    headers: {
      host: "localhost:3000",
      origin,
    },
    body: form,
  });
}

beforeEach(() => {
  resetAllRateLimits();
  jest.clearAllMocks();
  mockedSendToCrm.mockResolvedValue({ ok: true });
  mockedSendMail.mockResolvedValue({ messageId: "test-message" });
  mockedCreateTransport.mockReturnValue({ sendMail: mockedSendMail });

  process.env.SMTP_EMAIL = "smtp@example.test";
  process.env.SMTP_APP_PASSWORD = "not-a-real-password";
  process.env.FLUO_WEBHOOK_ORCAMENTO = "https://fluo.example.test/orcamento";
  process.env.FLUO_WEBHOOK_INDICACAO = "https://fluo.example.test/indicacao";
  process.env.IMGBB_API_KEY = "unit-test-key";
});

afterEach(() => {
  jest.restoreAllMocks();
  for (const [key, value] of originalEnvironment) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

describe("formulário de orçamento", () => {
  it("envia o contato ao CRM e os dois e-mails, escapando HTML", async () => {
    const response = await sendQuote(
      jsonRequest(
        "/api/send-quote",
        quoteBody({ message: "<script>alert(1)</script>" })
      )
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(mockedSendToCrm).toHaveBeenCalledWith(
      "https://fluo.example.test/orcamento",
      expect.objectContaining({
        nome: "Contato de Teste",
        pagina_origem: "Home (/)",
        utm_campaign: "validacao",
      })
    );
    expect(mockedSendMail).toHaveBeenCalledTimes(2);
    expect(mockedSendMail.mock.calls[0][0].html).toContain(
      "&lt;script&gt;alert(1)&lt;/script&gt;"
    );
  });

  it("rejeita empresa ausente sem chamar serviços externos", async () => {
    const response = await sendQuote(
      jsonRequest("/api/send-quote", quoteBody({ company: "" }))
    );

    expect(response.status).toBe(400);
    expect(mockedSendToCrm).not.toHaveBeenCalled();
    expect(mockedSendMail).not.toHaveBeenCalled();
  });

  it("marca o e-mail interno quando a entrega ao CRM falha", async () => {
    mockedSendToCrm.mockResolvedValue({ ok: false, reason: "HTTP 500" });
    jest.spyOn(console, "error").mockImplementation(() => {});

    const response = await sendQuote(
      jsonRequest("/api/send-quote", quoteBody())
    );

    expect(response.status).toBe(200);
    expect(mockedSendMail.mock.calls[0][0].subject).toContain(
      "[NÃO ENTROU NO CRM]"
    );
  });

  it("retorna erro se CRM e e-mail interno falharem", async () => {
    mockedSendToCrm.mockResolvedValue({ ok: false, reason: "HTTP 500" });
    mockedSendMail.mockRejectedValue(new Error("SMTP indisponível"));
    jest.spyOn(console, "error").mockImplementation(() => {});

    const response = await sendQuote(
      jsonRequest("/api/send-quote", quoteBody())
    );

    expect(response.status).toBe(502);
  });
});

describe("indicação de técnicos", () => {
  it("encaminha os links das fotos ao CRM sem falso alerta de bot", async () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "info").mockImplementation(() => {});
    const response = await sendIndication(
      jsonRequest("/api/indicacao-tecnicos", indicationBody())
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
    expect(mockedSendToCrm).toHaveBeenCalledWith(
      "https://fluo.example.test/indicacao",
      expect.objectContaining({
        nome_contato: "Contato de Teste",
        telefone: "47912345678",
        arquivo_url: "https://images.example/teste.jpg",
        arquivos_urls: "https://images.example/teste.jpg",
        pagina_origem: "Indicação dos técnicos (/indicacao-tecnicos)",
      })
    );
    expect(warn).not.toHaveBeenCalled();
  });

  it("rejeita telefone inválido sem enviar ao CRM", async () => {
    const response = await sendIndication(
      jsonRequest(
        "/api/indicacao-tecnicos",
        indicationBody({ telefone: "123" })
      )
    );

    expect(response.status).toBe(400);
    expect(mockedSendToCrm).not.toHaveBeenCalled();
  });

  it("retorna erro quando o CRM rejeita a indicação", async () => {
    mockedSendToCrm.mockResolvedValue({ ok: false, reason: "HTTP 500" });
    jest.spyOn(console, "error").mockImplementation(() => {});

    const response = await sendIndication(
      jsonRequest("/api/indicacao-tecnicos", indicationBody())
    );

    expect(response.status).toBe(502);
  });
});

describe("upload da foto da indicação", () => {
  it("valida origem e envia uma imagem ao ImgBB", async () => {
    const fetch = jest.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          data: { url: "https://images.example/teste.jpg" },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );

    const response = await uploadIndicationPhoto(photoRequest());

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      success: true,
      url: "https://images.example/teste.jpg",
    });
    expect(fetch).toHaveBeenCalledWith(
      "https://api.imgbb.com/1/upload?key=unit-test-key",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("bloqueia origem diferente sem chamar ImgBB", async () => {
    const fetch = jest.spyOn(globalThis, "fetch");
    const response = await uploadIndicationPhoto(
      photoRequest("https://outro-site.example")
    );

    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejeita conteúdo que não é imagem", async () => {
    const fetch = jest.spyOn(globalThis, "fetch");
    const response = await uploadIndicationPhoto(
      photoRequest("http://localhost:3000", Uint8Array.from([1, 2, 3, 4]))
    );

    expect(response.status).toBe(415);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("falha explicitamente sem chave e não chama ImgBB", async () => {
    delete process.env.IMGBB_API_KEY;
    const fetch = jest.spyOn(globalThis, "fetch");
    jest.spyOn(console, "error").mockImplementation(() => {});

    const response = await uploadIndicationPhoto(photoRequest());

    expect(response.status).toBe(502);
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("origem e UTMs", () => {
  it("formata a página de origem conhecida", () => {
    expect(formatSourcePage("/servicos/calibracao?utm_source=teste")).toBe(
      "Calibração (/servicos/calibracao)"
    );
  });

  it("lê todos os parâmetros UTM da URL", () => {
    expect(
      getUtmParams(
        "?utm_source=teste&utm_medium=site&utm_campaign=validacao&utm_term=abc&utm_content=botao"
      )
    ).toEqual({
      utm_source: "teste",
      utm_medium: "site",
      utm_campaign: "validacao",
      utm_term: "abc",
      utm_content: "botao",
    });
  });
});
