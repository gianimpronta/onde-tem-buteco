/** @jest-environment jsdom */

import {
  LIMITE_CAMINHO,
  LIMITE_TEXTO,
  montarUrlEvento,
  origemExterna,
  registrarEvento,
} from "@/lib/rastreio";

describe("montarUrlEvento", () => {
  it("monta a rota /e com o tipo e os parâmetros preenchidos", () => {
    expect(montarUrlEvento("busca", { q: "torresmo", cidade: "Rio", bairro: "", n: 3 })).toBe(
      "/e?t=busca&q=torresmo&cidade=Rio&n=3"
    );
  });

  it("corta texto livre no limite e ignora vazios", () => {
    const url = montarUrlEvento("busca", { q: "x".repeat(200), bairro: undefined, b: null });
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("q")).toHaveLength(LIMITE_TEXTO);
    expect(params.has("bairro")).toBe(false);
    expect(params.has("b")).toBe(false);
  });
});

describe("montarUrlEvento com caminho da página", () => {
  it("guarda o caminho inteiro", () => {
    const caminho = `/butecos/${"a".repeat(120)}`;
    const url = montarUrlEvento("pagina", { p: caminho });
    expect(new URLSearchParams(url.split("?")[1]).get("p")).toBe(caminho);
  });

  it("ainda limita caminhos enormes", () => {
    const url = montarUrlEvento("pagina", { p: `/${"a".repeat(400)}` });
    expect(new URLSearchParams(url.split("?")[1]).get("p")).toHaveLength(LIMITE_CAMINHO);
  });
});

describe("origemExterna", () => {
  it("devolve só o domínio de outro site", () => {
    expect(
      origemExterna("https://www.google.com/search?q=buteco", "onde-tem-buteco.impronta.dev")
    ).toBe("google.com");
  });

  it("ignora o próprio site e referrer inválido", () => {
    expect(
      origemExterna("https://onde-tem-buteco.impronta.dev/butecos", "onde-tem-buteco.impronta.dev")
    ).toBe("");
    expect(origemExterna("", "x.dev")).toBe("");
    expect(origemExterna("nao e url", "x.dev")).toBe("");
  });
});

describe("registrarEvento", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("usa sendBeacon quando existe", () => {
    const beacon = jest.fn().mockReturnValue(true);
    Object.defineProperty(navigator, "sendBeacon", { value: beacon, configurable: true });
    registrarEvento("visita");
    expect(beacon).toHaveBeenCalledWith("/e?t=visita");
  });

  it("cai para fetch com keepalive quando sendBeacon falha", () => {
    Object.defineProperty(navigator, "sendBeacon", {
      value: jest.fn().mockReturnValue(false),
      configurable: true,
    });
    const fetchMock = jest.fn().mockResolvedValue({});
    global.fetch = fetchMock as unknown as typeof fetch;
    registrarEvento("favorito", { v: "sim" });
    expect(fetchMock).toHaveBeenCalledWith("/e?t=favorito&v=sim", {
      method: "POST",
      keepalive: true,
    });
  });

  it("nunca lança erro", () => {
    Object.defineProperty(navigator, "sendBeacon", {
      value: () => {
        throw new Error("bloqueado");
      },
      configurable: true,
    });
    expect(() => registrarEvento("abriu")).not.toThrow();
  });
});
