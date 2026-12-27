import {endpoint, fallback, fromReleases} from "../../js/releases.js";

export async function onRequestGet() {
  let payload = fallback;
  try {
    const response = await fetch(endpoint, {
      headers: {Accept:"application/vnd.github+json","User-Agent":"LumeTV-Site"},
      signal: AbortSignal.timeout(4500)
    });
    if (response.ok) payload = fromReleases(await response.json());
  } catch (_) {
    // A versão incluída no site continua disponível durante falhas da API.
  }
  return new Response(JSON.stringify(payload), {
    headers: {
      "Content-Type":"application/json; charset=utf-8",
      "Cache-Control":"public, max-age=120",
      "X-Content-Type-Options":"nosniff"
    }
  });
}
