# MacMan site FTP (Hostinger)

Credentials live in repo root **`.env`** only (`FTP_*` vars). **Never** put passwords in skill files or commit `.env`.

## When to use FTP vs WooCommerce API

| Task | Use |
|------|-----|
| Product title, description, price, stock | **WooCommerce REST API** (`src/woo.js`) |
| Theme files, CSS, plugins, `functions.php`, `.htaccess`, uploads outside API | **FTP** |

Prefer the API for products. Use FTP when the change is not exposed by the API or user asks to edit server files directly.

## Connection (from `.env`)

| Variable | Example | Notes |
|----------|---------|--------|
| `FTP_HOST` | `77.37.37.22` | No `ftp://` prefix |
| `FTP_USER` | `u448787142.macman.ae` | Hostinger FTP username |
| `FTP_PASS` | *(in .env only)* | **Quote the value** if it contains `#` (e.g. `"pass#word"`) |
| `FTP_PORT` | `21` | Plain FTP |
| `FTP_ROOT` | `.` | Use `.` on Hostinger (login lands in `/public_html` already) |

WordPress core path examples (relative to `FTP_ROOT`):

- Theme: `wp-content/themes/<theme-name>/`
- Child theme CSS: `wp-content/themes/<theme>/style.css`
- Plugins: `wp-content/plugins/`
- Uploads: `wp-content/uploads/`

## CLI (macman-api)

From repo root, after `npm install`:

```bash
node src/cli-ftp.js list
node src/cli-ftp.js list wp-content/themes
node src/cli-ftp.js get wp-content/themes/mytheme/style.css ./style.css
node src/cli-ftp.js put ./style.css wp-content/themes/mytheme/style.css
```

## Agent workflow

1. Read `.env` for `FTP_*` (do not echo password in chat or logs).
2. **Download** target file before editing when possible.
3. Make minimal, focused changes; match existing code style.
4. **Upload** back to the same remote path.
5. Verify site (curl or browser) if user cares about a specific page.
6. For product copy, still prefer **WooCommerce API** unless FTP is explicitly required.

## Safety

- Do not delete core WordPress files unless user explicitly requests.
- Backup or download before overwrite.
- Do not commit `.env` or downloaded production secrets.
- If FTP password was exposed in chat, rotate it in Hostinger panel and update local `.env`.
