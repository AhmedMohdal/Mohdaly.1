# Adds a new release as the next ascending folder (v1, v2, v3, ...). Existing version folders are never modified.
param(
  [Parameter(Mandatory = $true)][string]$Source,
  [Parameter(Mandatory = $true)][string]$Summary,
  [switch]$NoPush
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
if (-not (Test-Path -LiteralPath $Source -PathType Container)) { throw "Source folder not found: $Source" }

git fetch origin 2>$null
if ($LASTEXITCODE -eq 0) { git pull --ff-only origin main 2>$null | Out-Null }

$nums = @(Get-ChildItem -LiteralPath $root -Directory | Where-Object { $_.Name -match '^v(\d+)$' } | ForEach-Object { [int]$Matches[1] })
$next = if ($nums.Count) { ($nums | Measure-Object -Maximum).Maximum + 1 } else { 1 }
$dest = Join-Path $root ("v$next")
if (Test-Path -LiteralPath $dest) { throw "v$next already exists - refusing to overwrite." }

New-Item -ItemType Directory -Path $dest | Out-Null
Copy-Item -Path (Join-Path $Source '*') -Destination $dest -Recurse

$date = Get-Date -Format 'yyyy-MM-dd'
$row = "| [v$next](v$next/) | $date | $($Summary -replace '\|','/') |"
$readme = Join-Path $root 'README.md'
$lines = [IO.File]::ReadAllLines($readme, [Text.Encoding]::UTF8)
$last = -1
for ($i = 0; $i -lt $lines.Length; $i++) { if ($lines[$i] -match '^\| \[v\d+\]') { $last = $i } }
if ($last -lt 0) { throw 'Version table not found in README.md' }
$out = [Collections.Generic.List[string]]::new($lines)
$out.Insert($last + 1, $row)
[IO.File]::WriteAllLines($readme, $out, (New-Object Text.UTF8Encoding($false)))

git add -- "v$next" README.md
git commit -m "Release v${next}: $Summary"
if (-not $NoPush) { git push origin main }
Write-Host "Released v$next"
