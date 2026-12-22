/**
 * Rastreio de uso sem cookie, no mesmo modelo do guia "Onde usar".
 *
 * Cada evento vira uma requisição `POST /e?t=<tipo>&...` para o próprio site.
 * A rota responde 204 e não guarda nada: o dado é a linha do access log do
 * Caddy, que o Promtail manda para o Loki (14 dias) e o Grafana resume.
 *
 * Regras (LGPD):
 * - nada de cookie, localStorage ou identificador do visitante;
 * - nada do usuário logado (nome, e-mail, id) vai no evento;
 * - texto livre (busca) cortado em 60 caracteres; caminho da página (`p`) em 200;
 * - origem só como domínio (`google.com`), nunca a URL inteira.
 */

export type ParametrosEvento = Record<string, string | number | boolean | null | undefined>;

export const LIMITE_TEXTO = 60;

/** O caminho identifica a página, então guarda o slug inteiro até este limite. */
export const LIMITE_CAMINHO = 200;

export function montarUrlEvento(tipo: string, params: ParametrosEvento = {}): string {
  const busca = new URLSearchParams({ t: tipo });
  for (const [chave, valor] of Object.entries(params)) {
    if (valor === undefined || valor === null || valor === "") continue;
    busca.set(
      chave,
      String(valor)
        .trim()
        .slice(0, chave === "p" ? LIMITE_CAMINHO : LIMITE_TEXTO)
    );
  }
  return `/e?${busca.toString()}`;
}

export function registrarEvento(tipo: string, params: ParametrosEvento = {}): void {
  if (typeof window === "undefined") return;
  try {
    const url = montarUrlEvento(tipo, params);
    const enviado = typeof navigator.sendBeacon === "function" && navigator.sendBeacon(url);
    if (!enviado) {
      fetch(url, { method: "POST", keepalive: true }).catch(() => {});
    }
  } catch {
    // Rastreio nunca pode quebrar a página.
  }
}

/** Domínio de onde a pessoa veio, só quando é outro site. */
export function origemExterna(referrer: string, hostAtual: string): string {
  if (!referrer) return "";
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    return host && host !== hostAtual.replace(/^www\./, "") ? host : "";
  } catch {
    return "";
  }
}
