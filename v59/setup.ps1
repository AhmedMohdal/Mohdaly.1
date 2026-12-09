# Mohdaly for Glass - one-time setup for THIS computer.
# Builds a native Windows app (embedded WebView2, no browser). Same app on every PC: access is decided only by the user role at login.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Security
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
# A package copied from another PC (zip, USB, network) carries the Windows "downloaded" mark; clear it so every PC builds the same app.
try { Get-ChildItem -LiteralPath $here -Recurse -File -ErrorAction SilentlyContinue | Unblock-File -ErrorAction SilentlyContinue } catch { }
$dir  = Join-Path $env:LOCALAPPDATA 'MohdalyForGlass'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$exe = Join-Path $dir 'MohdalyGlass.exe'
Get-Process -Name MohdalyGlass -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Milliseconds 500
# replace old app files, icons and any old browser profile.
# history.dat, settings.dat, inventory.dat and all d_*.dat data files are kept on purpose.
foreach ($old in 'profile','webview-data','app.dat','app.ico','mohdaly-gold.ico','mohdaly-logo.ico') { $o = Join-Path $dir $old; if (Test-Path $o) { Remove-Item $o -Recurse -Force -ErrorAction SilentlyContinue } }
if (Test-Path $exe) { Remove-Item $exe -Force }
$ico = Join-Path $dir 'mohdaly-logo.ico'
Copy-Item (Join-Path $here 'assets\mohdaly-logo.ico') $ico -Force
Copy-Item (Join-Path $here 'ocr.ps1') (Join-Path $dir 'ocr.ps1') -Force
$arch = if ([Environment]::Is64BitOperatingSystem) { 'x64' } else { 'x86' }


function Test-WV2Runtime {
  $g = '{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}'
  foreach ($p in "HKLM:\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\$g", "HKLM:\SOFTWARE\Microsoft\EdgeUpdate\Clients\$g", "HKCU:\SOFTWARE\Microsoft\EdgeUpdate\Clients\$g") {
    $v = (Get-ItemProperty $p -ErrorAction SilentlyContinue).pv
    if ($v -and $v -ne '0.0.0.0') { return $true }
  }
  return $false
}
if (-not (Test-WV2Runtime)) {
  Write-Host 'Installing the Microsoft WebView2 Runtime (one time)...'
  try {
    $b = Join-Path $env:TEMP 'MicrosoftEdgeWebview2Setup.exe'
    Invoke-WebRequest 'https://go.microsoft.com/fwlink/p/?LinkId=2124703' -OutFile $b -UseBasicParsing
    Start-Process $b -ArgumentList '/silent /install' -Wait
  } catch { Write-Host 'Could not install it automatically. Install the WebView2 Runtime from Microsoft, then run Setup again.' }
}

# WebView2 .NET components (Microsoft-signed). Uses assets\webview2\*.nupkg if present, otherwise downloads from nuget.org.
$tmp = Join-Path $env:TEMP ('wv2_' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmp | Out-Null
$zip = Join-Path $tmp 'wv2.zip'
$pkg = Get-ChildItem (Join-Path $here 'assets\webview2') -Filter '*.nupkg' -ErrorAction SilentlyContinue | Select-Object -First 1
if ($pkg) { Copy-Item $pkg.FullName $zip }
else {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  Write-Host 'Downloading WebView2 components from nuget.org...'
  foreach ($v in '1.0.2592.51','1.0.2478.35','1.0.2210.55') {
    try { Invoke-WebRequest "https://www.nuget.org/api/v2/package/Microsoft.Web.WebView2/$v" -OutFile $zip -UseBasicParsing; break } catch { Write-Host "  version $v not available, trying another..." }
  }
}
if (-not (Test-Path $zip)) { throw 'Could not get the WebView2 components. Connect to the internet, or put the Microsoft.Web.WebView2 .nupkg file into assets\webview2 and run Setup again.' }
Add-Type -AssemblyName System.IO.Compression.FileSystem
$ex = Join-Path $tmp 'x'
[IO.Compression.ZipFile]::ExtractToDirectory($zip, $ex)
$map = [ordered]@{
  'Microsoft.Web.WebView2.Core.dll'     = 'lib\net462\Microsoft.Web.WebView2.Core.dll'
  'Microsoft.Web.WebView2.WinForms.dll' = 'lib\net462\Microsoft.Web.WebView2.WinForms.dll'
  'WebView2Loader.dll'                  = "runtimes\win-$arch\native\WebView2Loader.dll"
}
foreach ($k in $map.Keys) {
  $src = Join-Path $ex $map[$k]
  if (-not (Test-Path $src)) { throw "Missing $($map[$k]) in the WebView2 package." }
  $sig = Get-AuthenticodeSignature $src
  if ($sig.Status -eq 'NotSigned' -or $sig.Status -eq 'HashMismatch' -or -not $sig.SignerCertificate -or $sig.SignerCertificate.Subject -notmatch 'Microsoft') { throw "Signature check failed for $k - not installing." }
  Copy-Item $src (Join-Path $dir $k) -Force
}
Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue

# ---- Offline OCR engine: RapidOCR (PaddleOCR det + Arabic / English rec, ONNX) on Microsoft ONNX Runtime 1.20.1.
# Optional: if any step fails the app keeps working and reads sketches with Windows OCR instead.
# Every file is pinned by SHA-256 (models) or Microsoft signature (runtime). Files placed in assets\ocr\ are used
# instead of downloading (same names, or microsoft.ml.onnxruntime.1.20.1.nupkg).
$ocrDir = Join-Path $dir 'ocr'
New-Item -ItemType Directory -Force -Path $ocrDir | Out-Null
$ocrAssets = Join-Path $here 'assets\ocr'
function Get-Sha([string]$p) { (Get-FileHash -Algorithm SHA256 -LiteralPath $p).Hash.ToLowerInvariant() }
$rapidBase = 'https://huggingface.co/SWHL/RapidOCR/resolve/1cfba2e90fc938db55889873735088de210cc173'
$monktBase = 'https://huggingface.co/monkt/paddleocr-onnx/resolve/7b02d0a30a07ba2b92ad1ff5a8941ae2c633de65'
$ocrFiles = [ordered]@{
  'det.onnx'    = @("$rapidBase/PP-OCRv4/ch_PP-OCRv4_det_infer.onnx", 'd2a7720d45a54257208b1e13e36a8479894cb74155a5efe29462512d42f49da9')
  'ar_rec.onnx' = @("$monktBase/languages/arabic/rec.onnx", '7982d371612785238fd99080cff36354deaec84fdc6ff7da9c82af4243fa0c9a')
  'ar_dict.txt' = @("$monktBase/languages/arabic/dict.txt", '637c27c88512c22089bef927b34ada08f748dc132ac70facd68d8202384c2726')
  'en_rec.onnx' = @("$monktBase/languages/english/rec.onnx", '4e16deb22c4da6468bdca539b2cd3c8687825538b67109177c47d359ab994cd7')
  'en_dict.txt' = @("$monktBase/languages/english/dict.txt", 'e025a66d31f327ba0c232e03f407ae8d105e1e709e7ccb3f408aa778c24e70d6')
}
foreach ($k in $ocrFiles.Keys) {
  $dst = Join-Path $ocrDir $k; $url = $ocrFiles[$k][0]; $sha = $ocrFiles[$k][1]
  if ((Test-Path $dst) -and (Get-Sha $dst) -eq $sha) { continue }
  try {
    $loc = Join-Path $ocrAssets $k
    if (Test-Path $loc) { Copy-Item $loc $dst -Force }
    else { Write-Host "Downloading offline OCR model $k ..."; [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest $url -OutFile $dst -UseBasicParsing }
    if ((Get-Sha $dst) -ne $sha) { Remove-Item $dst -Force; Write-Host "  $k failed the integrity check - not installed." }
  } catch { Remove-Item $dst -Force -ErrorAction SilentlyContinue; Write-Host "  Could not get $k - the app will use Windows OCR offline." }
}

function Test-MsSigned([string]$p) {
  $s = Get-AuthenticodeSignature $p
  return -not ($s.Status -eq 'NotSigned' -or $s.Status -eq 'HashMismatch' -or -not $s.SignerCertificate -or $s.SignerCertificate.Subject -notmatch 'Microsoft')
}
$ortDll = Join-Path $ocrDir 'onnxruntime.dll'
$ortSha = @{ 'x64' = '4cb41e89b8bf30578e1dd95e9c40292d61974a4bfcd666409302c4f0c5aa8ce0'; 'x86' = '8d2d4aab482f11efbf80b014d9428f90def03a4d417a75e8b2487b23af670d49' }[$arch]
$ortOk = (Test-Path $ortDll) -and (Get-Sha $ortDll) -eq $ortSha
if (-not $ortOk) {
  $nz = Join-Path $env:TEMP ('ort_' + [guid]::NewGuid().ToString('N') + '.zip')
  try {
    $loc = Join-Path $ocrAssets 'microsoft.ml.onnxruntime.1.20.1.nupkg'
    if (Test-Path $loc) { Copy-Item $loc $nz }
    else {
      Write-Host 'Downloading the offline OCR runtime from nuget.org (about 110 MB, one time; only 12 MB is kept)...'
      [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
      Invoke-WebRequest 'https://api.nuget.org/v3-flatcontainer/microsoft.ml.onnxruntime/1.20.1/microsoft.ml.onnxruntime.1.20.1.nupkg' -OutFile $nz -UseBasicParsing
    }
    if ((Get-Sha $nz) -ne '9c32108e9a1c78b090a95c2a219f244dd5f067d4caf68fb0f967103f3f20839c') { throw 'integrity check failed' }
    $zf = [IO.Compression.ZipFile]::OpenRead($nz)
    try {
      $en = $zf.GetEntry("runtimes/win-$arch/native/onnxruntime.dll")
      if (-not $en) { throw 'runtime not in package' }
      [IO.Compression.ZipFileExtensions]::ExtractToFile($en, $ortDll, $true)
    } finally { $zf.Dispose() }
    if (-not (Test-MsSigned $ortDll) -or (Get-Sha $ortDll) -ne $ortSha) { Remove-Item $ortDll -Force; throw 'signature check failed' }
  } catch { Remove-Item $ortDll -Force -ErrorAction SilentlyContinue; Write-Host "  Offline OCR runtime not installed ($($_.Exception.Message)) - Windows OCR will be used." }
  finally { Remove-Item $nz -Force -ErrorAction SilentlyContinue }
}

# ONNX Runtime needs the Microsoft Visual C++ 2015-2022 runtime 14.40 or newer (installing it asks for admin once).
$vcp = Join-Path ([Environment]::GetFolderPath('System')) 'msvcp140.dll'
if ($arch -eq 'x86' -and [Environment]::Is64BitOperatingSystem) { $vcp = Join-Path ([Environment]::GetFolderPath('SystemX86')) 'msvcp140.dll' }
$vcOk = $false
if (Test-Path $vcp) { $fv = (Get-Item $vcp).VersionInfo; $vcOk = $fv.FileMajorPart -gt 14 -or ($fv.FileMajorPart -eq 14 -and $fv.FileMinorPart -ge 40) }
if (-not $vcOk -and (Test-Path $ortDll)) {
  try {
    Write-Host 'Installing the Microsoft Visual C++ runtime for offline OCR (Windows may ask for permission)...'
    $vr = Join-Path $env:TEMP "vc_redist.$arch.exe"
    Invoke-WebRequest "https://aka.ms/vs/17/release/vc_redist.$arch.exe" -OutFile $vr -UseBasicParsing
    if (-not (Test-MsSigned $vr)) { throw 'signature check failed' }
    Start-Process $vr -ArgumentList '/install /passive /norestart' -Verb RunAs -Wait
    Remove-Item $vr -Force -ErrorAction SilentlyContinue
  } catch { Write-Host '  Visual C++ runtime not installed - the app will use Windows OCR offline.' }
}

$extra = [ordered]@{}

# The host source lives in host\Host.cs (one source: built ready-made for .NET 10, or here on .NET Framework as the fallback).
$cs = [IO.File]::ReadAllText((Join-Path $here 'host\Host.cs'))
$refs = @('System.dll','System.Drawing.dll','System.Windows.Forms.dll','System.Security.dll','System.Web.Extensions.dll',
          (Join-Path $dir 'Microsoft.Web.WebView2.Core.dll'), (Join-Path $dir 'Microsoft.Web.WebView2.WinForms.dll'))
function Build-App([bool]$withIcon) {
  if (Test-Path $exe) { Remove-Item $exe -Force -ErrorAction SilentlyContinue }
  $cp = New-Object System.CodeDom.Compiler.CompilerParameters
  $cp.GenerateExecutable = $true
  $cp.OutputAssembly = $exe
  $opt = "/target:winexe /platform:$arch"
  if ($withIcon) { $opt += ' /win32icon:"' + $ico + '"' }
  $cp.CompilerOptions = $opt
  foreach ($r in $refs) { [void]$cp.ReferencedAssemblies.Add($r) }
  Add-Type -TypeDefinition $cs -Language CSharp -CompilerParameters $cp
}
# .NET 10 (LTS): ready-made app in host\net10. It needs the .NET 10 Desktop Runtime: the machine one, or a per-user copy
# installed here into <app>\dotnet with Microsoft's signed dotnet-install.ps1 (no admin). Without it, the classic build is used.
function Test-NetRoot([string]$r) {
  foreach ($r in @($r)) {
    $ok = $true
    foreach ($fw in 'Microsoft.NETCore.App','Microsoft.WindowsDesktop.App') {
      $d = Join-Path $r ('shared\' + $fw)
      if (-not ((Test-Path $d) -and (Get-ChildItem $d -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like '10.*' }))) { $ok = $false }
    }
    if ($ok -and (Test-Path (Join-Path $r 'host\fxr'))) { return $true }
  }
  return $false
}
function Test-Net10 {
  # an incomplete copy next to the app would stop .NET from using the machine runtime: remove it
  $loc = Join-Path $dir 'dotnet'
  if ((Test-Path $loc) -and -not (Test-NetRoot $loc)) { Remove-Item $loc -Recurse -Force -ErrorAction SilentlyContinue }
  return ((Test-NetRoot $loc) -or (Test-NetRoot (Join-Path $env:ProgramFiles 'dotnet')))
}
function Install-Net10 {
  Write-Host 'Installing the Microsoft .NET 10 Desktop Runtime for this user (one time, about 80 MB)...'
  try {
    $s = Join-Path $env:TEMP 'dotnet-install.ps1'
    Invoke-WebRequest 'https://dot.net/v1/dotnet-install.ps1' -OutFile $s -UseBasicParsing
    $sg = Get-AuthenticodeSignature $s
    if ($sg.Status -ne 'Valid' -or -not $sg.SignerCertificate -or $sg.SignerCertificate.Subject -notmatch 'Microsoft') { throw 'the installer signature check failed' }
    foreach ($rt in 'dotnet','windowsdesktop') { & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $s -Runtime $rt -Channel 10.0 -Architecture x64 -InstallDir (Join-Path $dir 'dotnet') -NoPath | Out-Null }
    Remove-Item $s -Force -ErrorAction SilentlyContinue
  } catch { Write-Host ('  .NET 10 could not be installed (' + $_.Exception.Message + ') - the classic build is used.') }
}
$net = Join-Path $here 'host\net10'
$useNet = $false
if ($arch -eq 'x64' -and $env:MOHDALY_CLASSIC -ne '1' -and (Test-Path (Join-Path $net 'MohdalyGlass.exe'))) {
  if (-not (Test-Net10)) { Install-Net10 }
  if (Test-Net10) {
    $bad = @(Get-ChildItem $net -Recurse -Filter 'Microsoft.Web.WebView2*.dll') + @(Get-ChildItem $net -Recurse -Filter 'WebView2Loader.dll') | Where-Object { $sg = Get-AuthenticodeSignature $_.FullName; $sg.Status -ne 'Valid' -or $sg.SignerCertificate.Subject -notmatch 'Microsoft' }
    if ($bad) { Write-Host '  WebView2 parts of the .NET 10 app failed the signature check - the classic build is used.' } else { $useNet = $true }
  }
}
if ($useNet) {
  Write-Host 'Installing the app (.NET 10)...'
  Copy-Item (Join-Path $net '*') $dir -Recurse -Force
} else {
  Write-Host 'Building the app (classic .NET Framework)...'
  foreach ($f in 'MohdalyGlass.dll','MohdalyGlass.deps.json','MohdalyGlass.runtimeconfig.json','Microsoft.Web.WebView2.Wpf.dll') { $o = Join-Path $dir $f; if (Test-Path $o) { Remove-Item $o -Force -ErrorAction SilentlyContinue } }
  try { Build-App $true } catch {
    Write-Host 'Could not embed the icon in the program, building without it...'
    Build-App $false
  }
}

Write-Host 'Packing the app files...'
$ms = New-Object IO.MemoryStream
$bw = New-Object IO.BinaryWriter($ms)
$items = @()
foreach ($f in (Get-ChildItem (Join-Path $here 'payload') -File)) { $items += ,@($f.Name, $f.FullName) }
foreach ($k in $extra.Keys) { $items += ,@($k, $extra[$k]) }
$bw.Write([int]$items.Count)
foreach ($it in $items) {
  $b = [IO.File]::ReadAllBytes($it[1])
  $bw.Write([string]$it[0]); $bw.Write([int]$b.Length); $bw.Write([byte[]]$b)
}
foreach ($k in $extra.Keys) { Remove-Item $extra[$k] -Force -ErrorAction SilentlyContinue }
$bw.Flush()
# app.dat = "MGA1" + packed files: identical on every PC (no machine lock)
$pk = $ms.ToArray()
$out = New-Object byte[] ($pk.Length + 4)
[Array]::Copy([Text.Encoding]::ASCII.GetBytes('MGA1'), 0, $out, 0, 4)
[Array]::Copy($pk, 0, $out, 4, $pk.Length)
[IO.File]::WriteAllBytes((Join-Path $dir 'app.dat'), $out)

# Desktop + Start menu shortcuts with the gold icon
$sh = New-Object -ComObject WScript.Shell
foreach ($t in @((Join-Path ([Environment]::GetFolderPath('Desktop')) 'Mohdaly for Glass.lnk'), (Join-Path ([Environment]::GetFolderPath('Programs')) 'Mohdaly for Glass.lnk'))) {
  if (Test-Path $t) { Remove-Item $t -Force -ErrorAction SilentlyContinue }
  $l = $sh.CreateShortcut($t); $l.TargetPath = $exe; $l.WorkingDirectory = $dir
  $l.IconLocation = $ico + ',0'; $l.Description = 'Mohdaly for Glass'; $l.Save()
}
try { & "$env:SystemRoot\System32\ie4uinit.exe" -show } catch { }
Write-Host ''
Write-Host 'Setup complete. Use the "Mohdaly for Glass" shortcut on your Desktop.'
Write-Host 'You can now delete this setup folder - the app keeps working.'
