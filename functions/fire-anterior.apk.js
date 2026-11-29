// Atalho curto para o Downloader: baixa a VERSÃO ANTERIOR do APK (FireStick).
// Descobre sozinho qual é a release anterior no GitHub; se a consulta falhar, usa a reserva abaixo.
const REPO = "Drill23/lume-tv-atualizacoes";
const FALLBACK_APK = "https://github.com/" + REPO + "/releases/download/v2.2.1/Lume-TV-2.2.1-FireStick.apk";
const APK_CONTENT_TYPE = "application/vnd.android.package-archive";

async function previousApk() {
  try {
    const res = await fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=15", {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "LumeTV-Site" },
      signal: AbortSignal.timeout(3500)
    });
    if (!res.ok) return FALLBACK_APK;
    const list = await res.json();
    const mob = (Array.isArray(list) ? list : []).filter((r) => !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(String(r.tag_name || "")));
    const prev = mob[1];
    const a = prev && (prev.assets || []).find((x) => /^Lume-TV-\d+\.\d+\.\d+-FireStick\.apk$/i.test(String(x.name || "")));
    return a ? a.browser_download_url : FALLBACK_APK;
  } catch {
    return FALLBACK_APK;
  }
}

export async function onRequest({ request }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  const headers = new Headers();
  for (const name of ["Range", "If-Range"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  try {
    const upstream = await fetch(await previousApk(), { method: request.method, headers });
    if (upstream.status === 416 && headers.has("Range")) return upstream;
    if (upstream.ok && upstream.headers.get("Content-Type") === APK_CONTENT_TYPE) return upstream;
  } catch {
    // servidor de origem fora do ar
  }
  return new Response(request.method === "GET" ? "Download indisponível. Tente novamente em instantes." : null, {
    status: 502,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
  });
}
