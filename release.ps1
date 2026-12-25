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
# Windows PowerShell 5.1 reads a .ps1 without BOM as ANSI: any non-ASCII character in Setup would be garbled
foreach ($ps in Get-ChildItem -LiteralPath $Source -Filter '*.ps1' -File) {
  $bytes = [IO.File]::ReadAllBytes($ps.FullName)
  $hasBom = $bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF
  if (-not $hasBom -and ($bytes | Where-Object { $_ -gt 127 } | Select-Object -First 1)) { throw "$($ps.Name) has non-ASCII characters without a UTF-8 BOM - use \uXXXX escapes." }
}

# git writes progress to stderr; run it without PowerShell turning that into an error, and stop on a real failure
function Invoke-Git {
  $old = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
  & git @args 2>&1 | ForEach-Object { Write-Host "  $_" }
  $code = $LASTEXITCODE; $ErrorActionPreference = $old
  if ($code -ne 0) { throw "git $($args -join ' ') failed (exit $code)" }
}

# start from the latest remote state so the next number is never taken twice
Invoke-Git fetch origin
Invoke-Git pull --ff-only origin main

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

Invoke-Git add -- "v$next" README.md
Invoke-Git commit -m "Release v${next}: $Summary"
if (-not $NoPush) { Invoke-Git push origin main }
Write-Host "Released v$next"
