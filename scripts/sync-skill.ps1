# Sync macman-woocommerce-product skill to Cursor and Claude personal skills folders.
$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$skillSrc = Join-Path $repoRoot ".cursor\skills\macman-woocommerce-product"

if (-not (Test-Path (Join-Path $skillSrc "SKILL.md"))) {
  Write-Error "Skill not found at $skillSrc"
}

$targets = @(
  @{ Name = "Cursor"; Path = Join-Path $env:USERPROFILE ".cursor\skills\macman-woocommerce-product" },
  @{ Name = "Claude"; Path = Join-Path $env:USERPROFILE ".claude\skills\macman-woocommerce-product" }
)

foreach ($t in $targets) {
  $parent = Split-Path $t.Path -Parent
  if (-not (Test-Path $parent)) {
    New-Item -ItemType Directory -Force -Path $parent | Out-Null
  }
  if (Test-Path $t.Path) {
    Remove-Item -Recurse -Force $t.Path
  }
  Copy-Item -Recurse -Force $skillSrc $t.Path
  Write-Host "Synced to $($t.Name): $($t.Path)"
}

Write-Host "Done. Restart Claude if it was open."
