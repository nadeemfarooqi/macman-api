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

## Versioning this skill

- Bump `version` in `SKILL.md` frontmatter when rules change.
- Add a line to `CHANGELOG.md` in this folder.
- Consumers: `git pull` in the repo, then re-sync to `~/.cursor/skills/` or `~/.claude/skills/` (see [README.md](README.md)).
