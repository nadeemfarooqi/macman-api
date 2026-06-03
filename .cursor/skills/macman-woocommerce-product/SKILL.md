---
name: macman-woocommerce-product
description: >-
  Writes and updates MacMan Dubai (macman.ae) WooCommerce product titles and
  descriptions with SEO focus. Use when creating or rewriting product name,
  short_description, description, specs table, or pushing product content via
  WooCommerce REST API for MacMan.
version: "1.0.0"
---

# MacMan WooCommerce Product Content

Playbook for **product title and description** on [macman.ae](https://macman.ae). SEO-first, UAE/Dubai-aware, HTML for WooCommerce fields.

## On invocation

1. Read **[reference.md](reference.md)** for field rules, HTML structure, and API notes.
2. If an example helps, read **[examples.md](examples.md)**.
3. Research the real product (specs, compatibility) before writing—do not invent numbers.
4. Save draft JSON (e.g. `content-<slug>.json`) before updating live unless the user says push immediately.
5. After live updates, note changes in the repo **CHANGELOG.md** (skill folder) if you changed the rules.

## Title (`name`)

- SEO-first: product name + model/compatibility + category keyword where natural.
- Fix typos and broken formatting (no odd brackets, no `i pad`, no `[10.2)inch`).
- End with **`| MacMan Dubai`** for local SEO when it fits (not duplicated awkwardly).
- Put primary keywords early (product type, device model, size).

## Short description

- **One** `<p>...</p>` paragraph.
- Benefit-led: what it does, who it’s for.
- Light local SEO: Dubai / UAE when natural.
- Suitable for shop listing / meta-style snippet.

## Full description (required structure)

Use this order:

1. **Intro — 1–2 paragraphs** (`<p>`)
   - What the product is, compatibility, main use cases.
   - Optional second paragraph: design, protection, trust (“genuine”, “MacMan stocks…”).

2. **Features** — `<h3>Features</h3>` + `<ul><li>...</li></ul>`
   - Scannable bullets; factual, not fluff.

3. **Specifications** (when useful) — `<h3>Specifications</h3>` + table
   - **Required:** `<table class="specs-table">` with `<thead>` (Spec | Details) and `<tbody>` rows.
   - Include: compatibility, connectivity, materials, dimensions/weight only if verified, warranty if known.

## SEO and quality

- Use `<strong>` on product name and key models—sparingly.
- Natural keywords; no stuffing.
- Accurate specs only; use “—” or omit unknown values.
- Professional MacMan voice; UAE/Dubai where relevant.

## WooCommerce / API (macman-api project)

- Update fields: `name`, `short_description`, `description` (HTML allowed).
- Do **not** change price, SKU, stock, images, or categories unless the user asks.
- Credentials: `.env` only (`WOO_URL`, `WOO_CONSUMER_KEY`, `WOO_CONSUMER_SECRET`)—never commit keys.
- Example push: `updateProduct(id, { name, short_description, description })` via `src/woo.js`.

## Output checklist

Before publishing, confirm:

- [ ] Title clean and SEO-ready with MacMan Dubai where appropriate
- [ ] Short description is one paragraph in `<p>`
- [ ] Full description has 1–2 intros → Features → Specs table with `class="specs-table"`
- [ ] No invented technical specs
- [ ] Draft saved; user approved if they requested review first
