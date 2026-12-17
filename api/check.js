import { checkPassword } from './_auth.js';
import { putSmart, list, explain } from './_store.js';
import { del } from '@vercel/blob';

// Diagnostic pour l'admin : vérifie que le stockage fonctionne.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!checkPassword((req.body || {}).password)) return res.status(401).json({ error: 'Mot de passe incorrect' });
  try {
    const b = await putSmart(`check/test-${Date.now()}.txt`, 'ok', { contentType: 'text/plain', addRandomSuffix: true });
    try { await del(b.url); } catch (e) {}
    await list({ prefix: 'data/menu-', limit: 1 });
    return res.status(200).json({ ok: true, access: /\.private\./.test(b.url) ? 'private' : 'public' });
  } catch (e) {
    return res.status(500).json({ error: explain(e) });
  }
}
