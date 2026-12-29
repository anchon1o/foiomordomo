// Edge Function "foi" (proxecto xogos). As regras están en motor.js (copia do da web) e o reparto en sala.js.
import { atende } from './sala.js';

const TABOA = Deno.env.get('SUPABASE_URL') + '/rest/v1/foi_salas';
const CLAVE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const H = { apikey: CLAVE, Authorization: 'Bearer ' + CLAVE, 'Content-Type': 'application/json' };
const db = {
  async ler(c: string) { const r = await fetch(`${TABOA}?cod=eq.${c}&select=v,estado`, { headers: H }); if (!r.ok) throw new Error('bd ' + r.status); return (await r.json())[0] ?? null; },
  async crear(cod: string, estado: unknown) { const r = await fetch(TABOA, { method: 'POST', headers: H, body: JSON.stringify({ cod, estado }) }); await r.body?.cancel(); if (r.status === 409) return false; if (!r.ok) throw new Error('bd ' + r.status); return true; },
  async gardar(c: string, v: number, estado: unknown) { const r = await fetch(`${TABOA}?cod=eq.${c}&v=eq.${v}&select=v`, { method: 'PATCH', headers: { ...H, Prefer: 'return=representation' }, body: JSON.stringify({ estado, v: v + 1, cando: new Date().toISOString() }) }); if (!r.ok) throw new Error('bd ' + r.status); return (await r.json()).length === 1; },
  // as partidas sen movemento en 3 días bórranse soas
  async limpar() { const r = await fetch(`${TABOA}?cando=lt.${encodeURIComponent(new Date(Date.now() - 3 * 864e5).toISOString())}`, { method: 'DELETE', headers: H }); await r.body?.cancel(); },
};
const C = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS' };

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: C });
  let res: unknown;
  try {
    if (req.method === 'GET') res = { ok: true, atopa: await db.ler('AAAA') !== undefined };
    else { const t = await req.text(); res = t.length > 5000 ? { erro: 'datos' } : await atende(JSON.parse(t), db); }
  } catch (e) { console.error(e); res = { erro: 'servidor' }; }
  return new Response(JSON.stringify(res), { headers: { ...C, 'Content-Type': 'application/json' } });
});
