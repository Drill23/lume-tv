/**
 * Cloudflare Pages Function: /conta/cadastro e /conta/cadastro/retorno
 * Porta de entrada pública do "Entrar com o Google" do Lume TV. Repassa para o painel de acessos,
 * que continua cuidando do Google, das contas e do apoio ao projeto; a pessoa só vê este endereço.
 * Se o painel ainda não conhece este endereço (versão antiga), manda direto para o painel.
 */
const PANEL = "https://lume-tv-acessos.adriano-s-almeida.chatgpt.site";
const PUBLIC_HOST = "lume-tv-be0.pages.dev";
const ROUTES = { "cadastro": "/assinatura/cadastro", "cadastro/retorno": "/assinatura/cadastro/retorno" };

async function panelKnowsProxy() {
  try {
    const r = await fetch(PANEL + "/health", { cf: { cacheTtl: 60 } });
    const v = String((await r.json()).version || "").match(/^(\d+)\.(\d+)\.(\d+)/);
    if (!v) return false;
    const [a, b, c] = v.slice(1).map(Number);
    return a > 0 || b > 7 || (b === 7 && c >= 13);
  } catch { return false; }
}

export async function onRequest({ request, params }) {
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  const rest = [].concat(params.path || []).join("/");
  const target = ROUTES[rest];
  if (!target) return Response.redirect("https://" + PUBLIC_HOST + "/", 302);
  const url = new URL(request.url);
  const upstream = PANEL + target + url.search;
  if (!(await panelKnowsProxy())) return Response.redirect(upstream, 302);
  const headers = new Headers({ "X-Lume-Public-Host": PUBLIC_HOST });
  for (const name of ["Cookie", "User-Agent", "Accept", "Accept-Language"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  try {
    return await fetch(upstream, { method: request.method, headers, redirect: "manual" });
  } catch {
    return new Response("O Lume TV não conseguiu falar com o servidor agora. Tente de novo em instantes.", { status: 502, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}
