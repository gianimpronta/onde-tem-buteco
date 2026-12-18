describe("robots", () => {
  const originalNextAuthUrl = process.env.NEXTAUTH_URL;

  beforeEach(() => {
    jest.resetModules();
    process.env.NEXTAUTH_URL = "https://www.ondetembuteco.com.br";
  });

  afterEach(() => {
    if (originalNextAuthUrl === undefined) {
      delete process.env.NEXTAUTH_URL;
      return;
    }

    process.env.NEXTAUTH_URL = originalNextAuthUrl;
  });

  it("bloqueia login e minha conta para robôs e aponta o sitemap", async () => {
    const robotsModule = await import("@/app/robots");

    expect(robotsModule.default()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/login", "/minha-conta"],
      },
      sitemap: "https://www.ondetembuteco.com.br/sitemap.xml",
    });
  });

  it("usa a URL da Vercel quando NEXTAUTH_URL não está definida", async () => {
    delete process.env.NEXTAUTH_URL;
    const robotsModule = await import("@/app/robots");

    expect(robotsModule.default().sitemap).toBe("https://onde-tem-buteco.vercel.app/sitemap.xml");
  });
});
