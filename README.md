# Live LLM API Pricing Dataset (USD & PLN per 1M Tokens)

Daily updated open dataset of **335 active LLM API models** (11 free, 324 paid) with official USD and NBP PLN pricing per 1,000,000 tokens.

- **Last updated:** `2026-12-12` (NBP FX: `1 USD = 4.13 PLN`)
- **Interactive calculators & full 10-language catalog:** [kodyrabatowe.cleanwhale.pl/en/ai-pricing](https://kodyrabatowe.cleanwhale.pl/en/ai-pricing) · [Polish (/tanie-ai/porownanie)](https://kodyrabatowe.cleanwhale.pl/tanie-ai/porownanie)
- **Live Answer-First Guides:** [Cheapest LLM APIs](https://kodyrabatowe.cleanwhale.pl/en/ai-deals/cheapest-llm-api) · [Free LLM APIs](https://kodyrabatowe.cleanwhale.pl/en/ai-deals/free-llm-api) · [Cheaper AI Subscriptions & Credits](https://kodyrabatowe.cleanwhale.pl/en/ai-deals/cheaper-ai-subscriptions)
- **Public JSON API (CORS `*`):** `https://kodyrabatowe.cleanwhale.pl/api/ai-pricing.json`
- **Public Keyless MCP Server:** `https://kodyrabatowe.cleanwhale.pl/api/mcp` (`search_ai_pricing`, `list_ai_deals`, `search_promocodes`)

## Top 25 Cheapest Paid LLM APIs

| # | Model | Provider | Input / 1M | Output / 1M | Blended (PLN / 1M) | Context |
|---:|---|---|---:|---:|---:|---:|
| 1 | Solar Mini 4.5 | Upstage | $0.010 | $0.040 | 0.07 PLN | 524k |
| 2 | Llama 3.1 8B Instruct | DeepInfra | $0.020 | $0.040 | 0.10 PLN | 131k |
| 3 | Mistral Nemo | DeepInfra | $0.029 | $0.030 | 0.12 PLN | 131k |
| 4 | Summarize | ScaleDown | $0.040 | $0.00 | 0.12 PLN | 1M |
| 5 | Extract | ScaleDown | $0.040 | $0.00 | 0.12 PLN | 1M |
| 6 | Ling 3.0 Flash | Ant Digital | $0.021 | $0.063 | 0.13 PLN | 262k |
| 7 | Inkling 2 Mini | Chutes | $0.024 | $0.097 | 0.17 PLN | 1.0M |
| 8 | Inkling 2 Mini (TEE) | Chutes | $0.024 | $0.097 | 0.17 PLN | 262k |
| 9 | Gemma 3 4B | Parasail | $0.040 | $0.050 | 0.18 PLN | 131k |
| 10 | Llama 3 8B Lunaris | Parasail | $0.040 | $0.050 | 0.18 PLN | 8k |
| 11 | Gemma 4 26B A4B  (TEE) | Chutes | $0.032 | $0.117 | 0.22 PLN | 262k |
| 12 | Qwen3.7 Flash | Alibaba | $0.030 | $0.130 | 0.23 PLN | 1M |
| 13 | gpt-oss-20b | DeepInfra | $0.030 | $0.140 | 0.24 PLN | 131k |
| 14 | Mistral Small 3 | DeepInfra | $0.050 | $0.080 | 0.24 PLN | 33k |
| 15 | Schematron V2 Turbo | InferenceNet | $0.030 | $0.150 | 0.25 PLN | 128k |
| 16 | Nova Micro 1.0 | Amazon Bedrock | $0.035 | $0.140 | 0.25 PLN | 128k |
| 17 | Command R7B (12-2024) | Cohere | $0.037 | $0.150 | 0.27 PLN | 128k |
| 18 | gpt-oss-120b | DeepInfra | $0.037 | $0.170 | 0.29 PLN | 131k |
| 19 | Gemma 3 12B | DeepInfra | $0.050 | $0.150 | 0.31 PLN | 131k |
| 20 | Hy-MT2-1.8B | Tencent | $0.044 | $0.177 | 0.32 PLN | 8k |
| 21 | Nemotron 3.5 Lightning | CoreWeave | $0.050 | $0.160 | 0.32 PLN | 1.0M |
| 22 | Granite 4.2 8B | CoreWeave | $0.060 | $0.150 | 0.34 PLN | 131k |
| 23 | MythoMax 13B | Parasail | $0.080 | $0.110 | 0.36 PLN | 4k |
| 24 | DeepSeek V4 Flash 0423 | Cohere | $0.070 | $0.140 | 0.36 PLN | 1.0M |
| 25 | Phi 4 | DeepInfra | $0.070 | $0.140 | 0.36 PLN | 16k |

## Free LLM API Models ($0 / 1M Tokens — 11 active)

| # | Model | Vendor | Context |
|---:|---|---|---:|
| 1 | Muse Ember 1.1 (free) | Meta | 1.0M |
| 2 | Nemotron 3.5 Super VL (free) | NVIDIA | 1M |
| 3 | Nemotron 3.5 Lightning (free) | NVIDIA | 1M |
| 4 | Nemotron 3 Ultra (free) | NVIDIA | 1M |
| 5 | Toolcall (free) | scaledown | 1M |
| 6 | Gemma 4 26B A4B  (free) | Google | 262k |
| 7 | Gemma 4 31B (free) | Google | 262k |
| 8 | LFM3-1.7B (free) | liquid | 262k |
| 9 | Flint 1.1 (free) | recursive | 262k |
| 10 | Nemotron 3 Nano Omni (free) | NVIDIA | 256k |
| 11 | Free Models Router | openrouter | 200k |

## Machine-Readable Files

- [`prices.json`](./prices.json) — compact normalized JSON snapshot
- [`prices.csv`](./prices.csv) — flat CSV for spreadsheets & pandas

## Data Sources

Aggregated daily by [CleanWhale Kody Rabatowe & AI Pricing](https://kodyrabatowe.cleanwhale.pl/tanie-ai) from OpenRouter API, LiteLLM pricing registry, and NBP Table A exchange rates.
