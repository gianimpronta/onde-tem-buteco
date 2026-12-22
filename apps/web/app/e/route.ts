/**
 * Recebe os eventos de uso (`POST /e?t=...`, ver lib/rastreio.ts).
 *
 * Não grava nada: o registro é a própria linha do access log do Caddy.
 * O Caddy pode responder 204 antes de chegar aqui; esta rota existe para o
 * rastreio funcionar mesmo sem essa regra.
 */
const vazio = () =>
  new Response(null, {
    status: 204,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });

export const POST = vazio;
export const GET = vazio;
