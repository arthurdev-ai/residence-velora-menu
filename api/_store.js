import { put, list, get } from '@vercel/blob';

// Fonctionne avec un stockage Blob « Public » comme « Private ».
let MODE = process.env.BLOB_ACCESS === 'private' || process.env.BLOB_ACCESS === 'public' ? process.env.BLOB_ACCESS : null;

export const isPrivateUrl = (u) => /\.private\.blob\.vercel-storage\.com\//.test(u || '');

export async function putSmart(path, body, opts = {}) {
  const tries = MODE ? [MODE] : ['public', 'private'];
  let last;
  for (const access of tries) {
    try {
      const r = await put(path, body, { ...opts, access });
      MODE = access;
      return r;
    } catch (e) {
      last = e;
      if (!/access|private|public/i.test(String(e && e.message))) throw e;
    }
  }
  throw last;
}

export async function readText(blob) {
  if (!isPrivateUrl(blob.url)) {
    const r = await fetch(blob.url, { cache: 'no-store' });
    return r.ok ? r.text() : null;
  }
  const g = await get(blob.url, { access: 'private', useCache: false });
  if (!g || g.statusCode !== 200 || !g.stream) return null;
  return new Response(g.stream).text();
}

export { list, get };

// Message clair pour l'admin selon l'erreur du stockage.
export function explain(e) {
  const m = String((e && e.message) || e || '');
  if (/credentials|token|BLOB_STORE_ID|OIDC/i.test(m))
    return 'stockage non relié au projet. Sur Vercel : Storage > Blob > Connect Project (cocher Production), puis Deployments > Redeploy.';
  if (/suspended|quota|limit/i.test(m)) return 'stockage Vercel suspendu ou plein (' + m.slice(0, 120) + ').';
  return m.slice(0, 200) || 'erreur inconnue';
}
