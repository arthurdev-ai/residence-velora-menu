import { list, readText } from './_store.js';

// Renvoie les réglages et modifications de la carte enregistrés par l'admin.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { blobs } = await list({ prefix: 'data/menu-' });
    if (!blobs.length) return res.status(200).json({});
    blobs.sort((x, y) => new Date(y.uploadedAt) - new Date(x.uploadedAt));
    const t = await readText(blobs[0]);
    return res.status(200).json(t ? JSON.parse(t) : {});
  } catch (e) {
    console.error('menu', e);
    return res.status(200).json({});
  }
}
