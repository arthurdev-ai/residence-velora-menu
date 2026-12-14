import { checkPassword } from './_auth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.ADMIN_PASSWORD) return res.status(500).json({ error: 'ADMIN_PASSWORD manquant' });
  const ok = checkPassword(req.body && req.body.password);
  return res.status(ok ? 200 : 401).json({ ok });
}
