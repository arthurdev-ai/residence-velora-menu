import { del } from '@vercel/blob';
import { checkPassword } from './_auth.js';
import { putSmart, list, explain } from './_store.js';

// Enregistre l'état complet de l'admin (réglages, rubriques, produits).
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const body = req.body || {};
  if (!checkPassword(body.password)) return res.status(401).json({ error: 'Mot de passe incorrect' });
  const data = body.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return res.status(400).json({ error: 'Données invalides' });
  const json = JSON.stringify(data);
  if (json.length > 1_000_000) return res.status(413).json({ error: 'Données trop volumineuses' });
  try {
    await putSmart(`data/menu-${Date.now()}.json`, json, { contentType: 'application/json', addRandomSuffix: true });
  } catch (e) {
    console.error('save', e);
    return res.status(500).json({ error: explain(e) });
  }
  // On garde les 10 dernières versions (sauvegardes). Une erreur ici n'empêche pas l'enregistrement.
  try {
    const { blobs } = await list({ prefix: 'data/menu-' });
    blobs.sort((x, y) => new Date(y.uploadedAt) - new Date(x.uploadedAt));
    const old = blobs.slice(10).map((b) => b.url);
    if (old.length) await del(old);
  } catch (e) { console.error('cleanup', e); }
  return res.status(200).json({ ok: true });
}
