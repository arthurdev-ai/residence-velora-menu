import { timingSafeEqual } from 'node:crypto';

// Vérifie le mot de passe administrateur (variable ADMIN_PASSWORD sur Vercel).
export function checkPassword(pw) {
  const expected = process.env.ADMIN_PASSWORD || '';
  if (!expected || typeof pw !== 'string') return false;
  const a = Buffer.from(pw);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
