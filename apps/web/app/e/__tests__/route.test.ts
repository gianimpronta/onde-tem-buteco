import { GET, POST } from "@/app/e/route";

describe("rota /e", () => {
  it.each([
    ["POST", POST],
    ["GET", GET],
  ])("%s responde 204 sem corpo e sem cache", async (_metodo, handler) => {
    const resposta = handler();
    expect(resposta.status).toBe(204);
    expect(await resposta.text()).toBe("");
    expect(resposta.headers.get("Cache-Control")).toBe("no-store");
  });
});
