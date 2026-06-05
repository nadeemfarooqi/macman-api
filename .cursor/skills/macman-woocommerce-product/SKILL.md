---
name: macman-woocommerce-product
description: >-
  Manages MacMan Dubai (macman.ae): WooCommerce products (SEO copy via REST API),
  FTP for theme/plugin files, and Elementor page builds via elementor-builder skill.
  Use for product copy, specs-table HTML, WooCommerce updates, FTP edits, or
  Elementor page/section changes on macman.ae.
version: "1.4.0"
---

# MacMan WooCommerce Product Content

Playbook for **product title and description** on [macman.ae](https://macman.ae). SEO-first, UAE/Dubai-aware, HTML for WooCommerce fields.

## On invocation

1. Read **[reference.md](reference.md)** for field rules, HTML structure, and API notes.
2. For **MacBook / Mac display assemblies (used screens)**, read **[display-assembly-template.md](display-assembly-template.md)** — **required**; do not use the generic Features format below.
3. For **FTP / theme / plugin / server files**, read **[ftp.md](ftp.md)**.
4. For **Elementor page/section/layout changes**, use the **`elementor-builder`** skill (see below)—do not improvise Elementor JSON or widget structure without it.
5. If an example helps, read **[examples.md](examples.md)**.
6. Research the real product (specs, compatibility) before writing—do not invent numbers.
7. Save draft JSON (e.g. `content-<slug>.json`) before updating live unless the user says push immediately.
8. After live updates, note changes in the repo **CHANGELOG.md** (skill folder) if you changed the rules.
9. Read **[skill-maintenance.md](skill-maintenance.md)** — follow the **ask → update → GitHub → sync** flow when major reusable learnings appear.

## Skill maintenance (ask before saving permanently)

When work produces a **reusable** improvement (new workflow, rule, tool pattern, Hostinger/FTP quirk, content template), **ask the user**:

> “Should I add this to the MacMan skill and push to GitHub?”

If **yes**: update skill docs, bump `version`, update `CHANGELOG.md`, `git commit` + `git push`, run `scripts/sync-skill.ps1`. Details in **[skill-maintenance.md](skill-maintenance.md)**.

Do **not** add secrets to the skill. Do **not** update the skill without asking unless the user already requested it.

## Title (`name`)

**Display assemblies:** follow **[display-assembly-template.md](display-assembly-template.md)** — “Original … (Used) - Retina Display Assembly Screen Replacement”, **no** `| MacMan Dubai`.

**Other products (accessories, etc.):**

- SEO-first: product name + model/compatibility + category keyword where natural.
- Fix typos and broken formatting.
- End with **`| MacMan Dubai`** for local SEO when it fits.
- Put primary keywords early.

## Short description

**Display assemblies:** two paragraphs — Pre-Owned + complete top lid, then **`<b>Note:</b>`** genuine pulled-out screen (see template).

**Other products:** one `<p>` paragraph, benefit-led, light Dubai/UAE SEO.

## Full description (required structure)

**Display assemblies:** Compatibility → Not Compatible With → Technical Specifications (`specs-table`, `<tr><td>` rows). **No Features section.** See **[display-assembly-template.md](display-assembly-template.md)**.

**Other products:**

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
- Credentials: `.env` only (`WOO_*`, `FTP_*`)—never commit keys or passwords.
- Example push: `updateProduct(id, { name, short_description, description })` via `src/woo.js`.

## FTP (theme, plugins, non-API files)

- Use when editing files under `public_html` (CSS, theme, `.htaccess`, etc.).
- Credentials: `FTP_HOST`, `FTP_USER`, `FTP_PASS`, `FTP_PORT`, `FTP_ROOT` in `.env`.
- CLI: `node src/cli-ftp.js list | get | put` — see **[ftp.md](ftp.md)**.
- Download before edit; upload minimal diffs; prefer WooCommerce API for product data.

## Elementor page changes (required)

When the user asks to **change, build, or fix a page in Elementor** (layout, sections, widgets, templates, `_elementor_data`, Hello Elementor child theme, migration scripts):

1. **Use the `elementor-builder` skill** — read its `SKILL.md` and follow its workflow (eb.php helpers, container/widget patterns, gotchas, browser verification).
2. Invoke explicitly if needed: `/elementor-builder` or attach that skill.
3. **Do not** hand-edit `_elementor_data` JSON or patch Elementor markup without those patterns.
4. **Do not** use the WooCommerce API for Elementor layout work; **do not** use raw FTP for `_elementor_data` unless `elementor-builder` directs it (e.g. child theme CSS, migration PHP at site root).

### MacMan routing (which tool when)

| User request | Use |
|--------------|-----|
| Product title, description, price (WooCommerce) | **WooCommerce API** (`src/woo.js`) |
| Elementor page, section, template, widget layout | **`elementor-builder` skill** |
| Theme CSS/JS, `functions.php`, non-Elementor PHP | **FTP** (`src/ftp.js`) + skill `ftp.md` |

If the task spans both (e.g. new landing page + product links), start with **elementor-builder** for the page, then WooCommerce API for products.

## Output checklist

Before publishing, confirm:

**Display assembly:**

- [ ] Template in **[display-assembly-template.md](display-assembly-template.md)** followed
- [ ] Variable product, categories 39 + 27, price on Color variation
- [ ] Note block in short description

**Other products:**

- [ ] Title clean and SEO-ready with MacMan Dubai where appropriate
- [ ] Short description is one paragraph in `<p>`
- [ ] Full description has 1–2 intros → Features → Specs table with `class="specs-table"`
- [ ] No invented technical specs
- [ ] Draft saved; user approved if they requested review first
