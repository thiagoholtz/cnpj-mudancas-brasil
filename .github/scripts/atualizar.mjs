// Copia a edição mais nova dos dados abertos do LeadIA para dados/. Só entra arquivo com o formato esperado; nada é apagado.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const O = 'https://leadia.reveno.com.br'; const baixar = async (c) => { const r = await fetch(O + c, { signal: AbortSignal.timeout(60_000) }); if (!r.ok) throw new Error(`${c}: ${r.status}`); return r.text(); };
const gravar = (arq, t) => { if (existsSync(arq) && readFileSync(arq, 'utf8') === t) return; writeFileSync(arq, t); console.log(`atualizado: ${arq}`); };
const exigir = (ok, m) => { if (!ok) throw new Error(m); };

const js = await baixar('/dados/indice-de-aberturas.json'); const d = JSON.parse(js);
exigir(/^\d{4}-(0[1-9]|1[0-2])$/.test(d.mes) && d.total > 10_000 && d.serie?.length >= 2 && d.estados?.length === 27, 'índice fora do formato');
const csv = await baixar('/dados/indice-de-aberturas.csv'); exigir(/^﻿?mes;nivel;codigo;nome;aberturas_sem_mei\n/.test(csv) && csv.length < 200_000, 'CSV do índice fora do formato');
gravar(`dados/indice-de-aberturas-${d.mes}.json`, js); gravar(`dados/indice-de-aberturas-${d.mes}.csv`, csv);

const r = await fetch(`${O}/research/boletim-receita`, { redirect: 'manual' }); const ref = /boletim-receita-(\d{4}-\d{2})$/.exec(r.headers.get('location') ?? '')?.[1];
if (ref) { const m = await baixar(`/dados/mudancas-${ref}.csv`); exigir(m.split('\n')[0].replace(/^﻿/, '').split(/[;,]/).map((x) => x.trim()).includes('uf') && m.length < 200_000, 'CSV de mudanças fora do formato'); gravar(`dados/mudancas-${ref}.csv`, m); }
