// Mesma seleção na API e no espelho estático. Só aceita o conjunto completo.
const repo = "Drill23/lume-tv-atualizacoes";
const base = `https://github.com/${repo}/releases/download`;
export const endpoint = `https://api.github.com/repos/${repo}/releases?per_page=30`;
export const bundled = "4.1.4";
const bytes = {
  "Lume-TV-{v}-ARM64.apk": 27352956,
  "Lume-TV-{v}-Android.apk": 52817943,
  "Lume-TV-{v}-FireStick.apk": 27963264,
  "Lume-TV-{v}-iPhone.ipa": 48238843,
  "Instalar-Lume-TV-{v}.exe": 147987054,
  "LumeTV-{v}-Win64.zip": 99166682,
  "LumeTV-{v}-Win7-x86.zip": 94393210
};
const templates = {
  androidUniversal: "Lume-TV-{v}-Android.apk",
  androidArm64: "Lume-TV-{v}-ARM64.apk",
  fireStick: "Lume-TV-{v}-FireStick.apk",
  iphone: "Lume-TV-{v}-iPhone.ipa",
  windowsInstaller: "Instalar-Lume-TV-{v}.exe",
  windowsPortable64: "LumeTV-{v}-Win64.zip",
  windowsPortable32: "LumeTV-{v}-Win7-x86.zip"
};
const previousFile = (name, windows=false) => ({
  version: "2.5.0",
  url: `${base}/${windows ? "windows-v" : "v"}2.5.0/${name}`
});
const previous = {
  android: previousFile("Lume-TV-2.5.0-Android.apk"),
  androidtv: previousFile("Lume-TV-2.5.0-Android.apk"),
  firestick: previousFile("Lume-TV-2.5.0-FireStick.apk"),
  iphone: previousFile("Lume-TV-2.5.0-iPhone.ipa"),
  windows: previousFile("Instalar-Lume-TV-2.5.0.exe", true)
};
const versionPattern = /^(?:0|[1-9]\d{0,5})\.(?:0|[1-9]\d{0,5})\.(?:0|[1-9]\d{0,5})$/;
function compare(a, b) {
  const aa = a.split(".").map(Number), bb = b.split(".").map(Number);
  return aa[0]-bb[0] || aa[1]-bb[1] || aa[2]-bb[2];
}
const mb = n => (n / 1000000).toFixed(1).replace(".", ",");
function assemble(version, source, lookup) {
  const mobileTag = "v" + version, windowsTag = "windows-v" + version;
  const assets = {};
  for (const [key, pattern] of Object.entries(templates)) {
    const windows = key.startsWith("windows");
    const file = pattern.replace("{v}", version);
    const url = `${base}/${windows ? windowsTag : mobileTag}/${file}`;
    const size = lookup({key, pattern, windows, file, url});
    if (!Number.isSafeInteger(size) || size < 100000 || size > 2147483648) return null;
    if (version === bundled && size !== bytes[pattern]) return null;
    assets[key] = {file, url, size, sizeMb: mb(size)};
  }
  return {ok:true, source, mobileVersion:version, iosVersion:version, windowsVersion:version,
          mobileTag, windowsTag, previous, assets};
}
export const fallback = assemble(bundled, "fallback", ({pattern}) => bytes[pattern]);

export function fromReleases(releases) {
  if (!Array.isArray(releases)) return fallback;
  const tags = new Map();
  for (const item of releases) {
    if (!item || item.draft !== false || item.prerelease !== false || !Array.isArray(item.assets)) continue;
    const tag = String(item.tag_name);
    if (!/^(?:windows-)?v/.test(tag) || !versionPattern.test(tag.replace(/^(?:windows-)?v/, ""))) continue;
    tags.set(tag, item.assets.filter(x => x && x.state === "uploaded"));
  }
  const versions = [...tags.keys()].filter(tag=>tag.startsWith("v"))
    .map(tag=>tag.slice(1)).filter(v=>compare(v,bundled)>=0 && tags.has("windows-v"+v))
    .sort((a,b)=>compare(b,a));
  for (const version of versions) {
    const manifest = assemble(version, "github", ({file,windows,url}) => {
      const assets = tags.get((windows ? "windows-v" : "v") + version);
      const exact = assets.find(x => x.name === file && x.browser_download_url === url);
      if (!exact) return;
      // Os códigos QR e o Downloader dependem também dos nomes curtos.
      if (!windows) {
        const alias = file.replace("-" + version + "-", "-");
        const short = assets.find(x=>x.name === alias && x.browser_download_url === url.replace(file, alias));
        if (!short || short.size !== exact.size || (exact.digest && short.digest !== exact.digest)) return;
      }
      return exact.size;
    });
    if (manifest) return manifest;
  }
  return fallback;
}

// O HTML dos guias usa apenas nomes, tamanhos e URLs derivados localmente.
export function validate(input) {
  const v = input?.mobileVersion;
  if (!input?.ok || !["fallback","github"].includes(input.source) || typeof v !== "string"
      || !versionPattern.test(v) || compare(v,bundled)<0 || input.iosVersion!==v || input.windowsVersion!==v
      || input.mobileTag!=="v"+v || input.windowsTag!=="windows-v"+v) return null;
  return assemble(v, input.source, ({key,file,url})=>{
    const ref = input.assets?.[key];
    if (ref?.file === file && ref.url === url) return ref.size;
  });
}
