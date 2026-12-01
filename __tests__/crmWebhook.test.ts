import { sendToCrm } from "@/lib/crmWebhook";

describe("sendToCrm", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("não chama a rede sem endereço de webhook", async () => {
    const fetch = jest.spyOn(globalThis, "fetch");

    await expect(sendToCrm(undefined, { nome: "Teste" })).resolves.toEqual({
      ok: false,
      reason: "endereço do webhook não configurado",
    });
    expect(fetch).not.toHaveBeenCalled();
  });

  it("envia JSON e reconhece resposta bem-sucedida", async () => {
    const fetch = jest.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, { status: 204 })
    );
    const payload = { nome: "Teste", origem: "site" };

    await expect(
      sendToCrm("https://fluo.example.test/hook", payload)
    ).resolves.toEqual({ ok: true });
    expect(fetch).toHaveBeenCalledWith(
      "https://fluo.example.test/hook",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
  });

  it("retorna explicitamente status HTTP de falha", async () => {
    jest.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("", { status: 503 })
    );

    await expect(
      sendToCrm("https://fluo.example.test/hook", {})
    ).resolves.toEqual({ ok: false, reason: "HTTP 503" });
  });
});
