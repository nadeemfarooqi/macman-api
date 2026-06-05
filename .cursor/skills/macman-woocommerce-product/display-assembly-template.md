# MacBook / Mac display assembly template

**Use this for all used Retina display assembly listings** on macman.ae — not the generic “Features” product format.

**Live reference:** [A2141 16-inch screen](https://macman.ae/product/original-macbook-pro-16-inch-2019-a2141-used-retina-display-assembly-screen-replacement/)  
**Repo example:** `content-a1502-screen-silver.json` (A1502, Silver, AED 450)

---

## Product type (WooCommerce)

| Field | Value |
|-------|--------|
| `type` | `variable` |
| Categories | **39** Display Panel & Screens, **27** Parts & Components |
| Price | On **variation** (parent `regular_price` empty) |
| Attributes | Color (variation), display, Condition, Brand |

### Attribute IDs (global)

| id | name | variation | Example options |
|----|------|-----------|-----------------|
| 2 | Color | **true** | `Silver`, `Space Grey` |
| 3 | display | false | `13"`, `16"` |
| 1 | Condition | false | `Used` |
| 10 | Brand | false | `Apple` |

### Variation payload

```json
{
  "regular_price": "450",
  "manage_stock": true,
  "stock_quantity": 1,
  "stock_status": "instock",
  "status": "publish",
  "attributes": [{ "id": 2, "name": "Color", "option": "Silver" }]
}
```

Create via `POST /products/{id}/variations` after parent is saved as `variable`.

---

## Title (`name`)

Pattern (no `| MacMan Dubai` on display listings):

```
Original Screen for MacBook Pro {size}-inch {year/model} {MODEL} (Used) - Retina Display Assembly Screen Replacement
```

Examples:

- `Original MacBook Pro 16-inch (2019) A2141 (Used) - Retina Display Assembly Screen Replacement`
- `Original Screen for MacBook Pro 13-inch Late 2013 / Mid 2014 A1502 (Used) - Retina Display Assembly Screen Replacement`

Use **Original** (not bare “Used Screen”). Include model number **A####**. Year or “Late 2013 / Mid 2014” when relevant.

---

## Short description (exact structure)

Two blocks — **do not skip the Note**:

```html
<p>Pre-Owned original Retina display assembly for MacBook Pro {size}-inch {model} ({year}).<br />
Complete LCD top lid with panel, backlight, and housing for proper fit.</p>
<p><b>Note: </b> That is 100% genuine screen, pulled out from other device(Used &#8211; mint condition)</p>
```

Optional variant (13-inch listings): “Complete screen replacement with LCD, backlight, and housing for accurate fit and performance.”

---

## Full description (required sections)

**Do not use `<h3>Features</h3>`** for display assemblies. Use this order only:

1. **Intro paragraphs** (3–5 × `<p>`)
   - Original used (pulled-out) Retina display assembly
   - Complete top lid: LCD, backlight, front glass, integrated camera
   - Resolution, when full assembly is required (cracked, lines, backlight)
   - Laminated Retina — individual layers not replaceable
   - Original part / technician installation
   - Model-specific fit note (which years share the same assembly)

2. **`<h3>Compatibility</h3>`** + `<ul><li>…</li></ul>`

3. **`<h3>Not Compatible With</h3>`** + `<ul><li>…</li></ul>`
   - Always include nearby model numbers users confuse (e.g. Early 2015 A1502 vs Late 2013/Mid 2014)
   - MacBook Air, M-series, “individual LCD panels only (this is full assembly)”

4. **`<h3>Technical Specifications</h3>`** + `<table class="specs-table">`
   - Rows as `<tr><td>Label</td><td>Value</td></tr>` — **no `<thead>`** (match live site)
   - Standard rows: Product Type, Model Compatibility, Screen Size, Native Resolution, Display Technology, Finish, Condition
   - Add Color row when single color listing; omit duplicate if only Color attribute

**Never copy** `:contentReference[oaicite:…]` artifacts from other products.

---

## Technical Specifications table (minimum rows)

| Row | Typical value |
|-----|----------------|
| Product Type | Retina Display Assembly (Full Top Lid) |
| Model Compatibility | A#### (year range) |
| Screen Size | 13.3-inch / 16.0-inch |
| Native Resolution | e.g. 2560 × 1600 / 3072 × 1920 (Retina) |
| Display Technology | IPS LCD with LED Backlight |
| Finish | Glossy |
| Color | Silver / Space Grey (if fixed unit) |
| Condition | Original Used (Pulled Out) |

---

## API workflow

1. Fetch a similar live product (search by model) or read `template-a2141-screen.json` in repo root if present.
2. Draft `content-{model}-screen.json` from this template.
3. `createProduct(payload)` or `updateProduct(id, payload)` — include `type`, `attributes`, `default_attributes`.
4. Create/update **variation** with price + Color option.
5. Set slug: `original-screen-for-macbook-pro-...-a####-used-retina-display-assembly-screen-replacement` (lowercase, hyphens).

Helper script: `scripts/fix-a1502-product.js` (pattern for update + variation).

---

## Checklist before publish

- [ ] Title matches “Original … (Used) - Retina Display Assembly Screen Replacement”
- [ ] Short description has **Note** block (genuine / pulled out / mint condition)
- [ ] Description has Compatibility + Not Compatible With + Technical Specifications (not Features)
- [ ] `specs-table` with `<tr><td>` rows only
- [ ] Variable product + Color variation + price on variation
- [ ] Categories 39 + 27
- [ ] Compatibility researched (iFixit / Apple specs) — no wrong year swaps
- [ ] Image added if user provided asset (match sibling listings)
