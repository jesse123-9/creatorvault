# CreatorVault Affiliate Draft Agent

This starter automates draft creation only. It does not apply to affiliate programmes, publish content, buy anything, or guarantee income.

## Files
- `agent.mjs` — creates Markdown drafts, using Claude if an API key is configured, otherwise a local template.
- `data/products.json` — products and verified facts to write about.
- `drafts/` — generated drafts.
- `.github/workflows/affiliate-agent.yml` — manual and weekly scheduled runs.

## Add to your existing repository
Upload these files and folders into the root of your existing `creatorvault` repository. **Keep your current `index.html` and do not replace it.**

## Run it
1. Edit `data/products.json` with real products and facts you have checked on each provider's official site.
2. Leave `affiliateUrl` blank until an eligible account holder has received an approved tracking link.
3. In GitHub, open **Actions** → **CreatorVault affiliate draft agent** → **Run workflow**.
4. Generated drafts will appear in `drafts/`.

## Claude option
Claude API use can cost money. Do not create or fund an API account or add an API key yourself. A parent/guardian must check age rules, pricing and billing and manage any API access. If they choose to configure it, add a repository secret named `ANTHROPIC_API_KEY` under **Settings → Secrets and variables → Actions**. Never put the key in code.

## Important
Affiliate programmes have their own age and account rules. Do not claim to be an adult or bypass age checks. A parent/guardian must check the programme rules and manage any account/payments where permitted. Before publishing, a human must verify claims, prices, links, disclosures and suitability. Income is not guaranteed.
