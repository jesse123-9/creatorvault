import fs from "node:fs/promises";

const products = JSON.parse(await fs.readFile(new URL("./data/products.json", import.meta.url), "utf8"));
const outDir = new URL("./drafts/", import.meta.url);
await fs.mkdir(outDir, { recursive: true });

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function clean(s = "") {
  return String(s).replace(/[<>]/g, "").trim();
}
function template(p) {
  return `# ${clean(p.name)}: creator-focused overview

> **Affiliate disclosure:** This page may contain affiliate links. If a reader buys through one of these links, the site owner may earn a commission at no extra cost to the reader.

## What it is
${clean(p.description)}

## Features to consider
${(p.features || []).map(x => `- ${clean(x)}`).join("\n") || "- Add verified features to data/products.json."}

## Who might find it useful?
${clean(p.audience || "Creators comparing tools for their workflow.")}

## Before choosing
- Check the provider's current price and terms.
- Confirm the features suit your needs.
- Compare alternatives before buying.

## Find out more
${p.affiliateUrl ? `[Visit the provider](${p.affiliateUrl})` : "Add an approved affiliate tracking link before publishing."}

---
*Automatically generated draft. Verify every claim, price and link before publishing.*
`;
}
async function askClaude(p) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2026-10-21"
    },
    body: JSON.stringify({
      model: process.env.CLAUDE_MODEL || "claude-haiku-5-5",
      max_tokens: 1200,
      messages: [{
        role: "user",
        content: `Write a balanced affiliate article draft for creators using only these facts. Do not invent prices, ratings, test results or features. Include pros and cons only when supported; otherwise list what readers should verify. Include this disclosure near the top: "Affiliate disclosure: This page may contain affiliate links. If a reader buys through one of these links, the site owner may earn a commission at no extra cost to the reader." End by reminding the editor to verify details before publishing.\n\n${JSON.stringify(p, null, 2)}`
      }]
    })
  });
  if (!response.ok) throw new Error(`Claude API returned ${response.status}: ${await response.text()}`);
  const data = await response.json();
  return (data.content || []).filter(x => x.type === "text").map(x => x.text).join("\n");
}

if (!Array.isArray(products) || products.length === 0) {
  throw new Error("Add a product to data/products.json first.");
}
for (const p of products) {
  if (!p.name || !p.description) {
    console.log("Skipping an entry without name or description.");
    continue;
  }
  const content = process.env.ANTHROPIC_API_KEY ? await askClaude(p) : template(p);
  const filename = `${slug(p.name)}.md`;
  await fs.writeFile(new URL(filename, outDir), content, "utf8");
  console.log(`Created drafts/${filename}`);
}
console.log(process.env.ANTHROPIC_API_KEY
  ? "Claude draft run complete. Nothing was published."
  : "Template draft run complete. Configure an adult-managed API key to enable Claude. Nothing was published.");
