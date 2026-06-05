# MacMan product content — reference

## WooCommerce fields

| Field | Format | Notes |
|-------|--------|--------|
| `name` | Plain text (HTML entities OK in API response) | Product title / H1 on site |
| `short_description` | HTML | Often shown on archive cards |
| `description` | HTML | Full product page body |

Other fields (`regular_price`, `sku`, `categories`, `images`) are out of scope unless the user explicitly requests them.

## HTML patterns

### Specs table (required class)

```html
<h3>Specifications</h3>
<table class="specs-table">
<thead>
<tr><th>Spec</th><th>Details</th></tr>
</thead>
<tbody>
<tr><td>Compatibility</td><td>...</td></tr>
</tbody>
</table>
```

Theme/CSS can target `.specs-table` for borders, spacing, and mobile layout.

### Features list

```html
<h3>Features</h3>
<ul>
<li>...</li>
</ul>
```

## API (macman-api)

- List/get: `getProducts`, `getProduct`, `getProductBySlug`
- Update: `updateProduct(id, payload)`
- CLI: `node src/cli-products.js get-by-slug <slug>`

Product slug = last segment of `/product/<slug>/` URL.

## Display assemblies (used MacBook screens)

- **Required:** **[display-assembly-template.md](display-assembly-template.md)**
- Reference product: [A2141 listing](https://macman.ae/product/original-macbook-pro-16-inch-2019-a2141-used-retina-display-assembly-screen-replacement/)
- Repo example JSON: `content-a1502-screen-silver.json`

## Elementor

- Page/section/layout work → **`elementor-builder` skill** (not this skill’s product copy rules).
- Skill path (personal): `~/.claude/skills/elementor-builder/` or `~/.cursor/skills/elementor-builder/` if installed.

## FTP (macman-api)

- Config: `src/ftp.js` (reads `FTP_*` from `.env`)
- CLI: `node src/cli-ftp.js list | get | put`
- Full playbook: **[ftp.md](ftp.md)**

## Versioning this skill

- Bump `version` in `SKILL.md` frontmatter when rules change.
- Add a line to `CHANGELOG.md` in this folder.
- **Ask the user** before capturing major reusable learnings — see **[skill-maintenance.md](skill-maintenance.md)**.
- After user approves: commit, push to `https://github.com/nadeemfarooqi/macman-api`, run `scripts/sync-skill.ps1`.
- Consumers: `git pull` in the repo, then re-sync to `~/.cursor/skills/` or `~/.claude/skills/` (see [README.md](README.md)).
