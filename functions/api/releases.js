/**
 * Cloudflare Pages Function: /api/releases
 * Busca automaticamente as últimas versões publicadas no GitHub Releases
 * (mobile/TV: tag vX.Y.Z · Windows: tag windows-vX.Y.Z) para manter o site
 * sempre sincronizado sem precisar editar links manualmente a cada release.
 */
const REPO = "Drill23/lume-tv-atualizacoes";
const GH_RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=15`;
const DL_BASE = `https://github.com/${REPO}/releases`;

const FALLBACK = {
  ok: true,
  source: "fallback",
  mobileVersion: "2.2.4",
  windowsVersion: "2.3.5",
  mobileTag: "v2.2.4",
  windowsTag: "windows-v2.3.5",
  assets: {
    androidUniversal: {
      url: `${DL_BASE}/latest/download/Lume-TV-Android.apk`,
      sizeMb: "49,3"
    },
    androidArm64: {
      url: `${DL_BASE}/latest/download/Lume-TV-ARM64.apk`,
      sizeMb: "25,3"
    },
    fireStick: {
      url: `${DL_BASE}/latest/download/Lume-TV-FireStick.apk`,
      sizeMb: "25,9"
    },
    iphone: {
      url: `${DL_BASE}/latest/download/Lume-TV-iPhone.ipa`,
      file: "Lume-TV-2.2.2-iPhone.ipa",
      sizeMb: "46,1"
    },
    windowsInstaller: {
      url: `${DL_BASE}/download/windows-v2.3.5/Instalar-Lume-TV-2.3.5.exe`,
      file: "Instalar-Lume-TV-2.3.5.exe",
      sizeMb: "91,5"
    },
    windowsPortable64: {
      url: `${DL_BASE}/download/windows-v2.3.5/LumeTV-2.3.5-Win64.zip`,
      sizeMb: "61,1"
    },
    windowsPortable32: {
      url: `${DL_BASE}/download/windows-v2.3.5/LumeTV-2.3.5-Win7-x86.zip`,
      sizeMb: "57,0"
    }
  }
};

function fmtMb(bytes, fallbackMb) {
  if (!Number.isFinite(bytes) || bytes <= 0) return fallbackMb;
  return (bytes / (1024 * 1024)).toFixed(1).replace(".", ",");
}

function findAsset(release, regex) {
  const list = Array.isArray(release?.assets) ? release.assets : [];
  return list.find((a) => regex.test(String(a?.name || ""))) || null;
}

// Versão anterior de cada plataforma (plano B do site): a release logo abaixo da atual.
function previousFrom(list) {
  const ok = (r, re) => r && !r.draft && !r.prerelease && re.test(String(r.tag_name || ""));
  const mob = list.filter((r) => ok(r, /^v\d+\.\d+\.\d+$/));
  const win = list.filter((r) => ok(r, /^windows-v\d+\.\d+\.\d+$/));
  const ver = (name) => ((String(name || "").match(/(\d+\.\d+\.\d+)/) || [])[1] || "");
  const out = {};
  const uni = findAsset(mob[1], /^Lume-TV-\d+\.\d+\.\d+-Android\.apk$/i);
  const fs = findAsset(mob[1], /^Lume-TV-\d+\.\d+\.\d+-FireStick\.apk$/i);
  if (uni) { out.android = { version: ver(uni.name), url: uni.browser_download_url }; out.androidtv = out.android; }
  if (fs) out.firestick = { version: ver(fs.name), url: fs.browser_download_url };
  const curIos = ver((findAsset(mob[0], /^Lume-TV-\d+\.\d+\.\d+-iPhone\.ipa$/i) || {}).name);
  for (const r of mob.slice(1)) {
    const a = findAsset(r, /^Lume-TV-\d+\.\d+\.\d+-iPhone\.ipa$/i);
    if (a && ver(a.name) !== curIos) { out.iphone = { version: ver(a.name), url: a.browser_download_url }; break; }
  }
  const wExe = findAsset(win[1], /^Instalar-Lume-TV-.*\.exe$/i);
  if (wExe) out.windows = { version: ver(wExe.name), url: wExe.browser_download_url };
  return out;
}

function respond(payload) {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export async function onRequestGet() {
  try {
    const res = await fetch(GH_RELEASES_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "LumeTV-Site"
      },
      signal: AbortSignal.timeout(4500)
    });
    if (!res.ok) return respond(FALLBACK);
    const releases = await res.json();
    if (!Array.isArray(releases)) return respond(FALLBACK);

    const mobileRel = releases.find(
      (r) => !r.draft && !r.prerelease && /^v(\d+\.\d+\.\d+)$/.test(String(r.tag_name || ""))
    );
    const winRel = releases.find(
      (r) => !r.draft && !r.prerelease && /^windows-v(\d+\.\d+\.\d+)$/.test(String(r.tag_name || ""))
    );

    const mobileVersion = mobileRel
      ? String(mobileRel.tag_name).replace(/^v/, "")
      : FALLBACK.mobileVersion;
    const windowsVersion = winRel
      ? String(winRel.tag_name).replace(/^windows-v/, "")
      : FALLBACK.windowsVersion;

    const aUni = findAsset(mobileRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?Android\.apk$/i);
    const aArm = findAsset(mobileRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?ARM64\.apk$/i);
    const aFs = findAsset(mobileRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?FireStick\.apk$/i);
    const aIos = findAsset(mobileRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?iPhone\.ipa$/i);

    const wExe = findAsset(winRel, /^Instalar-Lume-TV-.*\.exe$/i);
    const wZip64 = findAsset(winRel, /^LumeTV-.*-Win64\.zip$/i);
    const wZip32 = findAsset(winRel, /^LumeTV-.*-Win7-x86\.zip$/i);

    return respond({
      ok: true,
      source: "github",
      mobileVersion,
      windowsVersion,
      mobileTag: mobileRel ? mobileRel.tag_name : FALLBACK.mobileTag,
      windowsTag: winRel ? winRel.tag_name : FALLBACK.windowsTag,
      previous: previousFrom(releases),
      assets: {
        androidUniversal: {
          url: aUni?.browser_download_url || `${DL_BASE}/latest/download/Lume-TV-Android.apk`,
          sizeMb: fmtMb(aUni?.size, FALLBACK.assets.androidUniversal.sizeMb)
        },
        androidArm64: {
          url: aArm?.browser_download_url || `${DL_BASE}/latest/download/Lume-TV-ARM64.apk`,
          sizeMb: fmtMb(aArm?.size, FALLBACK.assets.androidArm64.sizeMb)
        },
        fireStick: {
          url: aFs?.browser_download_url || `${DL_BASE}/latest/download/Lume-TV-FireStick.apk`,
          sizeMb: fmtMb(aFs?.size, FALLBACK.assets.fireStick.sizeMb)
        },
        iphone: {
          url: aIos?.browser_download_url || `${DL_BASE}/latest/download/Lume-TV-iPhone.ipa`,
          file: aIos?.name || FALLBACK.assets.iphone.file,
          sizeMb: fmtMb(aIos?.size, FALLBACK.assets.iphone.sizeMb)
        },
        windowsInstaller: {
          url: wExe?.browser_download_url || FALLBACK.assets.windowsInstaller.url,
          file: wExe?.name || `Instalar-Lume-TV-${windowsVersion}.exe`,
          sizeMb: fmtMb(wExe?.size, FALLBACK.assets.windowsInstaller.sizeMb)
        },
        windowsPortable64: {
          url: wZip64?.browser_download_url || FALLBACK.assets.windowsPortable64.url,
          sizeMb: fmtMb(wZip64?.size, FALLBACK.assets.windowsPortable64.sizeMb)
        },
        windowsPortable32: {
          url: wZip32?.browser_download_url || FALLBACK.assets.windowsPortable32.url,
          sizeMb: fmtMb(wZip32?.size, FALLBACK.assets.windowsPortable32.sizeMb)
        }
      }
    });
  } catch (_) {
    return respond(FALLBACK);
  }
}
