import { get } from '@vercel/blob';

// Sert les photos et vidéos d'un stockage Blob « Private » aux clients du menu.
export default async function handler(req, res) {
  const u = String((req.query && req.query.u) || '');
  if (!/^https:\/\/[a-z0-9-]+\.private\.blob\.vercel-storage\.com\/media\/[\w\-.%]+$/i.test(u)) return res.status(400).end();
  try {
    const g = await get(u, { access: 'private' });
    if (!g || g.statusCode !== 200 || !g.stream) return res.status(404).end();
    res.setHeader('Content-Type', (g.blob && g.blob.contentType) || 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    const buf = Buffer.from(await new Response(g.stream).arrayBuffer());
    return res.status(200).send(buf);
  } catch (e) {
    console.error('file', e);
    return res.status(404).end();
  }
}
