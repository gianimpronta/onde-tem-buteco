/** @jest-environment jsdom */

import { render } from "@testing-library/react";
import { RastreioBusca } from "@/components/rastreio/rastreio-busca";
import { RastreioPaginas } from "@/components/rastreio/rastreio-paginas";
import { registrarEvento } from "@/lib/rastreio";

jest.mock("@/lib/rastreio", () => ({
  ...jest.requireActual("@/lib/rastreio"),
  registrarEvento: jest.fn(),
}));

let caminho = "/";
jest.mock("next/navigation", () => ({
  usePathname: () => caminho,
  useSearchParams: () => new URLSearchParams("utm_source=instagram"),
}));

const registrar = registrarEvento as jest.Mock;

beforeEach(() => {
  registrar.mockClear();
  caminho = "/";
});

describe("RastreioPaginas", () => {
  it("registra a abertura e depois cada troca de página", () => {
    const { rerender } = render(<RastreioPaginas />);
    expect(registrar).toHaveBeenCalledWith("abriu", { p: "/", de: "", utm: "instagram" });

    caminho = "/butecos";
    rerender(<RastreioPaginas />);
    expect(registrar).toHaveBeenLastCalledWith("pagina", { p: "/butecos" });
    expect(registrar).toHaveBeenCalledTimes(2);
  });
});

describe("RastreioBusca", () => {
  it("registra busca com filtros e número de resultados", () => {
    render(<RastreioBusca q="torresmo" cidade="Rio" n={4} />);
    expect(registrar).toHaveBeenCalledWith("busca", {
      q: "torresmo",
      cidade: "Rio",
      bairro: undefined,
      n: 4,
    });
  });

  it("não registra a lista sem filtro", () => {
    render(<RastreioBusca n={1097} />);
    expect(registrar).not.toHaveBeenCalled();
  });
});
