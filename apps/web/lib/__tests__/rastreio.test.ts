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

/** Fake de `navigator.sendBeacon`: guarda as URLs e responde como configurado. */
class FakeBeacon {
  readonly urls: string[] = [];

  constructor(private readonly resposta: "aceita" | "recusa" | "lanca") {}

  enviar = (url: string): boolean => {
    if (this.resposta === "lanca") throw new Error("bloqueado");
    this.urls.push(url);
    return this.resposta === "aceita";
  };

  instalar(): void {
    Object.defineProperty(navigator, "sendBeacon", { value: this.enviar, configurable: true });
  }
}

/** Fake de `fetch`: guarda cada chamada e responde 204. */
class FakeFetch {
  readonly chamadas: Array<{ url: string; init?: RequestInit }> = [];

  buscar = (url: string, init?: RequestInit): Promise<Response> => {
    this.chamadas.push({ url, init });
    return Promise.resolve({ status: 204 } as Response);
  };
}

describe("registrarEvento", () => {
  const fetchOriginal = global.fetch;

  afterEach(() => {
    global.fetch = fetchOriginal;
  });

  it("usa sendBeacon quando existe", () => {
    const beacon = new FakeBeacon("aceita");
    beacon.instalar();
    registrarEvento("visita");
    expect(beacon.urls).toEqual(["/e?t=visita"]);
  });

  it("cai para fetch com keepalive quando sendBeacon falha", () => {
    new FakeBeacon("recusa").instalar();
    const rede = new FakeFetch();
    global.fetch = rede.buscar as typeof fetch;
    registrarEvento("favorito", { v: "sim" });
    expect(rede.chamadas).toEqual([
      { url: "/e?t=favorito&v=sim", init: { method: "POST", keepalive: true } },
    ]);
  });

  it("nunca lança erro", () => {
    new FakeBeacon("lanca").instalar();
    expect(() => registrarEvento("abriu")).not.toThrow();
  });
});
