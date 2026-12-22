import type { MetadataRoute } from "next";

// Cada página de buteco linka um /login?callbackUrl=... diferente, e robôs como o
// crawler do Meta seguiam todos eles. Isso não ajuda a busca e gastava o limite
// diário de leituras do bouncer da CrowdSec no Cloudflare. O Disallow vale para
// qualquer query string, então /login cobre todas as variações.
export default function robots(): MetadataRoute.Robots {
  const baseUrl = new URL(process.env.NEXTAUTH_URL ?? "https://onde-tem-buteco.vercel.app");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/login", "/minha-conta"],
    },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}
