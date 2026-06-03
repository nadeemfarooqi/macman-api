# Skill maintenance — when to capture learnings permanently

## Rule (required)

After completing work on macman.ae, if you introduced or discovered something **reusable** that would boost future productivity, **ask the user**:

> “This looks like a permanent improvement (e.g. [brief description]). Should I add it to the MacMan skill and push to GitHub?”

**Do not** silently update the skill or push without confirmation—unless the user already said to add it to the skill.

## What counts as “major” / worth adding

| Add to skill | Do not add (one-off) |
|--------------|----------------------|
| New content rules (title format, HTML structure, category voice) | Single product copy for one SKU |
| New tools/CLI patterns (`cli-ftp`, batch scripts) | Typo fix on one page |
| FTP paths, theme names, Hostinger quirks | Temporary debug steps |
| WooCommerce field mappings or API workflows | Credentials or secrets |
| Recurring SEO/localization patterns for MacMan | User-specific preferences stated once casually |
| Error fixes that will recur (e.g. `.env` quoting for `#` in passwords) | |

When in doubt, **ask**.

## If user says yes — update and sync

1. Edit skill files under `.cursor/skills/macman-woocommerce-product/` (`SKILL.md`, `reference.md`, `ftp.md`, or `examples.md` as needed).
2. Bump `version` in `SKILL.md` frontmatter (semver: patch = typo/clarity, minor = new section/rule, major = breaking workflow change).
3. Add entry to **`CHANGELOG.md`** in the skill folder.
4. From repo root **`macman-api`**:
   ```powershell
   git add .
   git commit -m "skill: describe what was added"
   git push
   powershell -File scripts/sync-skill.ps1
   ```
5. Tell the user what was added and the GitHub URL: `https://github.com/nadeemfarooqi/macman-api/tree/main/.cursor/skills/macman-woocommerce-product`

## Never put in the skill

- Passwords, API keys, FTP credentials (`.env` only)
- Customer/order PII
- One-time file paths that change every session without generalizing the pattern
