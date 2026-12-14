import { list } from '@vercel/blob';

// Renvoie les réglages et modifications de la carte enregistrés par l'admin.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { blobs } = await list({ prefix: 'data/menu-' });
    if (!blobs.length) return res.status(200).json({});
    blobs.sort((x, y) => new Date(y.uploadedAt) - new Date(x.uploadedAt));
    const r = await fetch(blobs[0].url, { cache: 'no-store' });
    if (!r.ok) return res.status(200).json({});
    return res.status(200).json(await r.json());
  } catch (e) {
    return res.status(200).json({});
  }
}
