# macman-woocommerce-product (Agent Skill)

SEO-focused WooCommerce product copy for **MacMan Dubai** (macman.ae). Works in **Cursor** and **Claude Desktop / Claude Code**.

## Install from GitHub

### 1. Clone the repo

```bash
git clone https://github.com/nadeemfarooqi/macman-api.git
cd macman-api
```

### 2. Cursor

Copy or symlink the skill into personal skills:

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.cursor\skills"
Copy-Item -Recurse -Force ".cursor\skills\macman-woocommerce-product" "$env:USERPROFILE\.cursor\skills\"
```

Or use a **symlink** so updates flow automatically after `git pull`:

```powershell
cmd /c mklink /D "%USERPROFILE%\.cursor\skills\macman-woocommerce-product" "D:\path\to\macman-api\.cursor\skills\macman-woocommerce-product"
```

Cursor also loads skills from **`.cursor/skills/` inside the project** when that folder is your workspace—no copy needed if you open `macman-api` in Cursor.

### 3. Claude Desktop / Claude Code

Copy or symlink into Claude’s skills folder:

```powershell
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.claude\skills"
Copy-Item -Recurse -Force ".cursor\skills\macman-woocommerce-product" "$env:USERPROFILE\.claude\skills\"
```

Symlink (recommended for easy updates):

```powershell
cmd /c mklink /D "%USERPROFILE%\.claude\skills\macman-woocommerce-product" "D:\path\to\macman-api\.cursor\skills\macman-woocommerce-product"
```

Restart Claude after install. Invoke with `/macman-woocommerce-product` or ask Claude to use the skill when editing MacMan product copy.

Docs: [Claude skills](https://code.claude.com/docs/en/skills.md)

---

## Keeping the skill up to date

| Approach | How updates work |
|----------|------------------|
| **Symlink** (best) | `git pull` in `macman-api` → skill files update instantly in Cursor/Claude |
| **Copy** | After each `git pull`, re-run the `Copy-Item` commands above |
| **Project-only** | Open `macman-api` in Cursor; skill lives in `.cursor/skills/` in the repo |

### When rules change

1. Edit `SKILL.md` / `reference.md` / `examples.md` in this folder.
2. Bump `version` in `SKILL.md` frontmatter.
3. Add an entry to **CHANGELOG.md**.
4. Commit and push to GitHub.
5. On each machine: `git pull` (and re-copy if not using a symlink).

### Optional sync script

From repo root after pull:

```powershell
.\scripts\sync-skill.ps1
```

---

## Files

| File | Purpose |
|------|---------|
| `SKILL.md` | Main instructions (required) |
| `display-assembly-template.md` | Used MacBook Retina screen listings (A2141 format) |
| `skill-maintenance.md` | When/how to ask user to persist learnings + GitHub sync |
| `reference.md` | Field rules, HTML, API |
| `examples.md` | Before/after samples |
| `CHANGELOG.md` | Version history |
| `README.md` | Install and update (this file) |
