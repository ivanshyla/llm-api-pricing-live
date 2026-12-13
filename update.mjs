#!/usr/bin/env node
import fs from 'node:fs';

const API_URL = 'https://kodyrabatowe.cleanwhale.pl/api/ai-pricing.json';
const res = await fetch(API_URL, { headers: { 'User-Agent': 'llm-api-pricing-live/1.0' } });
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();

const plnRate = data.fx?.plnPerUnit?.USD || null;
const updated = String(data.updated || new Date().toISOString()).slice(0, 10);

const fmtUsd = (v) => {
  if (v === null || v === undefined) return '—';
  const n = Number(v);
  if (n === 0) return '$0.00';
  if (n < 0.01) return `$${n.toFixed(4)}`;
  if (n < 1) return `$${n.toFixed(3)}`;
  return `$${n.toFixed(2)}`;
};
const fmtPln = (usd) => {
  if (usd === null || usd === undefined || !plnRate) return '—';
  const p = Number(usd) * Number(plnRate);
  if (p === 0) return '0.00 PLN';
  return p < 0.05 ? `${p.toFixed(3)} PLN` : `${p.toFixed(2)} PLN`;
};
const fmtCtx = (c) => (!c ? '—' : c >= 1e6 ? `${(c / 1e6).toFixed(c % 1e6 === 0 ? 0 : 1)}M` : `${Math.round(c / 1000)}k`);

const paid = (data.models || [])
  .filter((m) => !m.free && m.price && Number.isFinite(m.price.input) && Number.isFinite(m.price.output) && (m.price.input + m.price.output) > 0)
  .map((m) => ({ ...m, blended: (m.price.input * 3 + m.price.output) / 4 }))
  .sort((a, b) => a.blended - b.blended);

const free = (data.models || [])
  .filter((m) => m.free)
  .sort((a, b) => (b.context || 0) - (a.context || 0));

const topPaid = paid.slice(0, 25);
const topFree = free.slice(0, 25);

const md = [
  '# Live LLM API Pricing Dataset (USD & PLN per 1M Tokens)',
  '',
  `Daily updated open dataset of **${data.models?.length || 0} active LLM API models** (${free.length} free, ${paid.length} paid) with official USD and NBP PLN pricing per 1,000,000 tokens.`,
  '',
  `- **Last updated:** \`${updated}\`${plnRate ? ` (NBP FX: \`1 USD = ${Number(plnRate).toFixed(2)} PLN\`)` : ''}`,
  '- **Interactive calculators & full 10-language catalog:** [kodyrabatowe.cleanwhale.pl/en/ai-pricing](https://kodyrabatowe.cleanwhale.pl/en/ai-pricing) · [Polish (/tanie-ai/porownanie)](https://kodyrabatowe.cleanwhale.pl/tanie-ai/porownanie)',
  '- **Live Answer-First Guides:** [Cheapest LLM APIs](https://kodyrabatowe.cleanwhale.pl/en/ai-deals/cheapest-llm-api) · [Free LLM APIs](https://kodyrabatowe.cleanwhale.pl/en/ai-deals/free-llm-api) · [Cheaper AI Subscriptions & Credits](https://kodyrabatowe.cleanwhale.pl/en/ai-deals/cheaper-ai-subscriptions)',
  '- **Public JSON API (CORS `*`):** `https://kodyrabatowe.cleanwhale.pl/api/ai-pricing.json`',
  '- **Public Keyless MCP Server:** `https://kodyrabatowe.cleanwhale.pl/api/mcp` (`search_ai_pricing`, `list_ai_deals`, `search_promocodes`)',
  '',
  '## Top 25 Cheapest Paid LLM APIs',
  '',
  '| # | Model | Provider | Input / 1M | Output / 1M | Blended (PLN / 1M) | Context |',
  '|---:|---|---|---:|---:|---:|---:|',
  ...topPaid.map((m, i) => `| ${i + 1} | ${m.name} | ${m.price.provider} | ${fmtUsd(m.price.input)} | ${fmtUsd(m.price.output)} | ${fmtPln(m.blended)} | ${fmtCtx(m.context)} |`),
  '',
  `## Free LLM API Models ($0 / 1M Tokens — ${free.length} active)`,
  '',
  '| # | Model | Vendor | Context |',
  '|---:|---|---|---:|',
  ...topFree.map((m, i) => `| ${i + 1} | ${m.name} | ${m.vendor} | ${fmtCtx(m.context)} |`),
  '',
  '## Machine-Readable Files',
  '',
  '- [`prices.json`](./prices.json) — compact normalized JSON snapshot',
  '- [`prices.csv`](./prices.csv) — flat CSV for spreadsheets & pandas',
  '',
  '## Data Sources',
  '',
  'Aggregated daily by [CleanWhale Kody Rabatowe & AI Pricing](https://kodyrabatowe.cleanwhale.pl/tanie-ai) from OpenRouter API, LiteLLM pricing registry, and NBP Table A exchange rates.',
  '',
].join('\n');

fs.writeFileSync('README.md', md);
fs.writeFileSync('prices.json', JSON.stringify({ updated, fx: data.fx, total: data.models.length, models: data.models }, null, 2) + '\n');
const csvRows = [
  'id,name,vendor,provider,free,input_usd_1m,output_usd_1m,context',
  ...(data.models || []).map((m) => [
    m.id,
    `"${String(m.name || '').replace(/"/g, '""')}"`,
    `"${String(m.vendor || '').replace(/"/g, '""')}"`,
    `"${String(m.price?.provider || '').replace(/"/g, '""')}"`,
    m.free ? 'true' : 'false',
    m.price?.input ?? '',
    m.price?.output ?? '',
    m.context ?? '',
  ].join(',')),
];
fs.writeFileSync('prices.csv', csvRows.join('\n') + '\n');
console.log(`Updated README.md, prices.json, prices.csv: total=${data.models.length}, paid=${paid.length}, free=${free.length}`);
