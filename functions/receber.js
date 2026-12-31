// Endpoint exclusivo do QR da página de downloads. Nada de redirecionamentos
// escolhidos pelo visitante ou de repassar a campanha ao GitHub.
import { onRequestGet as releases } from './api/releases.js';
export async function onRequest({request}) {
  if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405});
  const params = new URL(request.url).searchParams;
  const refs = params.getAll('ref'), apps = params.getAll('app');
  const assets = new Map([['android','androidUniversal'],['firestick','fireStick'],['arm64','androidArm64'],['iphone','iphone']]);
  const key = assets.get(apps[0]);
  if (!key || apps.length !== 1 || refs.length !== 1 || !/^[a-f0-9]{32}$/.test(refs[0]))
    return new Response(null,{status:400});
  const manifest = await (await releases()).json();
  return new Response(null,{status:302,headers:{
    Location:manifest.assets[key].url,
    'Set-Cookie':'__Host-lume_tv_ref='+refs[0]+'; Secure; Path=/; SameSite=Lax; Max-Age=31536000',
    'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'
  }});
}
