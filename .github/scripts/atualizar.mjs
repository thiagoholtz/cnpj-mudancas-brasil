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

// Densidade por município (Receita × IBGE). O ano vem do cabeçalho do próprio arquivo.
const dens = await baixar('/dados/densidade-empresas.csv'); const ano = /^\uFEFF?ibge;uf;municipio;populacao_(\d{4});empresas_ativas;abertas_12_meses;empresas_por_mil_habitantes\n/.exec(dens)?.[1]; const nl = dens.trim().split('\n').length;
exigir(ano && nl > 5_400 && nl < 5_700 && dens.length < 600_000, 'CSV de densidade fora do formato'); gravar(`dados/densidade-empresas-${ano}.csv`, dens);

// Cidade × atividade do Índice (lote SEO 07/12/2026): 100 cidades que mais abriram, cruzamentos com 5 ou mais.
const ca = await baixar('/dados/indice-de-aberturas-cidade-atividade.csv');
exigir(/^﻿?mes;uf;cidade;cnae;atividade;aberturas_sem_mei\n/.test(ca) && ca.split('\n')[1]?.startsWith(d.mes) && ca.length < 600_000, 'CSV cidade × atividade fora do formato');
gravar(`dados/indice-de-aberturas-cidade-atividade-${d.mes}.csv`, ca);
writeFileSync(process.env.GITHUB_OUTPUT ?? '/dev/null', `mes=${d.mes}\n`, { flag: 'a' });
