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

$cs = @'
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Printing;
using System.Globalization;
using System.IO;
using System.Net;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

public class MohdalyGlassForm : Form
{
    const string Host = "app.mohdaly.local";
    const string Csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
    static readonly byte[] Ent = Encoding.UTF8.GetBytes("mohdaly-glass-v1");
    static readonly byte[] HistEnt = Encoding.UTF8.GetBytes("mohdaly-glass-hist-v1");

    readonly string dir;
    readonly Dictionary<string, byte[]> files;
    WebView2 web;
    bool closeOk = false, closing = false;
    NotifyIcon tray;

    public MohdalyGlassForm(string dir, Dictionary<string, byte[]> files)
    {
        this.dir = dir;
        this.files = files;
        Text = "Mohdaly for Glass";
        ClientSize = new Size(1280, 860);
        MinimumSize = new Size(420, 640);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = Color.FromArgb(36, 28, 14);
        try { Icon = new Icon(Path.Combine(dir, "mohdaly-logo.ico")); } catch (Exception) { }
        web = new WebView2();
        web.Dock = DockStyle.Fill;
        web.DefaultBackgroundColor = Color.FromArgb(251, 243, 220);
        Controls.Add(web);
        Load += delegate (object s, EventArgs e) { Init(); };
        FormClosing += OnClosing;
    }

    // Dark olive/brown title bar with gold text (Windows 11 colours; Windows 10 falls back to the dark title bar).
    [DllImport("dwmapi.dll")]
    static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);

    protected override void OnHandleCreated(EventArgs e)
    {
        base.OnHandleCreated(e);
        try
        {
            int on = 1;
            if (DwmSetWindowAttribute(Handle, 20, ref on, 4) != 0) DwmSetWindowAttribute(Handle, 19, ref on, 4);
            int caption = 0x000E1C24;
            int text = 0x004AB8E2;
            int border = 0x0008658A;
            DwmSetWindowAttribute(Handle, 35, ref caption, 4);
            DwmSetWindowAttribute(Handle, 36, ref text, 4);
            DwmSetWindowAttribute(Handle, 34, ref border, 4);
        }
        catch (Exception) { }
    }

    async void Init()
    {
        MigrateAll();
        try
        {
            string udf = Path.Combine(dir, "webview-data");
            CoreWebView2Environment env = await CoreWebView2Environment.CreateAsync(null, udf, null);
            await web.EnsureCoreWebView2Async(env);
            CoreWebView2 core = web.CoreWebView2;

            CoreWebView2Settings st = core.Settings;
            st.AreDevToolsEnabled = false;
            st.AreDefaultContextMenusEnabled = false;
            st.AreBrowserAcceleratorKeysEnabled = false;
            st.IsStatusBarEnabled = false;
            st.IsZoomControlEnabled = false;
            st.IsPasswordAutosaveEnabled = false;
            st.IsGeneralAutofillEnabled = false;
            st.IsWebMessageEnabled = true;
            st.AreHostObjectsAllowed = false;

            core.AddWebResourceRequestedFilter("https://" + Host + "/*", CoreWebView2WebResourceContext.All);
            core.WebResourceRequested += OnResource;
            core.NavigationStarting += delegate (object s, CoreWebView2NavigationStartingEventArgs e)
            {
                Uri u;
                if (!Uri.TryCreate(e.Uri, UriKind.Absolute, out u)) { e.Cancel = true; return; }
                if (u.Scheme == "http" || u.Scheme == "https") { if (u.Host != Host) e.Cancel = true; }
                else if (u.Scheme != "blob" && u.Scheme != "data" && u.Scheme != "about") e.Cancel = true;
            };
            core.NewWindowRequested += delegate (object s, CoreWebView2NewWindowRequestedEventArgs e) { e.Handled = true; };
            core.PermissionRequested += delegate (object s, CoreWebView2PermissionRequestedEventArgs e) { e.State = CoreWebView2PermissionState.Deny; };
            core.WebMessageReceived += OnMessage;
            core.Navigate("https://" + Host + "/index.html");
        }
        catch (Exception ex)
        {
            MessageBox.Show("The Microsoft WebView2 Runtime could not be started.\r\nRe-run Setup, or install it from https://go.microsoft.com/fwlink/p/?LinkId=2124703\r\n\r\n" + ex.Message,
                "Mohdaly for Glass", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            Close();
        }
    }

    static byte[] BodyOf(CoreWebView2WebResourceRequestedEventArgs e)
    {
        if (e.Request.Content == null) return new byte[0];
        MemoryStream ms = new MemoryStream();
        e.Request.Content.CopyTo(ms);
        return ms.ToArray();
    }

    static void WriteSafe(string path, byte[] bytes)
    {
        string tmp = path + ".tmp";
        using (FileStream fs = new FileStream(tmp, FileMode.Create, FileAccess.Write, FileShare.None, 4096, FileOptions.WriteThrough))
        {
            fs.Write(bytes, 0, bytes.Length);
            fs.Flush(true);
        }
        if (!File.Exists(path)) { File.Move(tmp, path); return; }
        try { File.Replace(tmp, path, path + ".bak", true); }
        catch (Exception)
        {
            File.Copy(path, path + ".bak", true);
            File.Copy(tmp, path, true);
            File.Delete(tmp);
        }
    }

    // ---- portable data format (same on every PC): "MGP1" + IV + AES-256-CBC + HMAC-SHA256.
    // Files written by older versions (Windows DPAPI, bound to one PC) are still read on that PC and rewritten portable.
    static byte[] PKey(byte[] ent, string purpose)
    {
        byte[] a = Encoding.UTF8.GetBytes("mohdaly-glass-portable-v1|" + purpose + "|");
        byte[] b = new byte[a.Length + ent.Length];
        Buffer.BlockCopy(a, 0, b, 0, a.Length);
        Buffer.BlockCopy(ent, 0, b, a.Length, ent.Length);
        using (SHA256 h = SHA256.Create()) return h.ComputeHash(b);
    }

    static RijndaelManaged Cipher(byte[] ent)
    {
        RijndaelManaged c = new RijndaelManaged();
        c.BlockSize = 128; c.KeySize = 256; c.Mode = CipherMode.CBC; c.Padding = PaddingMode.PKCS7;
        c.Key = PKey(ent, "enc");
        return c;
    }

    static bool IsPortable(byte[] b)
    {
        return b != null && b.Length >= 68 && b[0] == (byte)'M' && b[1] == (byte)'G' && b[2] == (byte)'P' && b[3] == (byte)'1';
    }

    static byte[] Seal(byte[] data, byte[] ent)
    {
        using (RijndaelManaged c = Cipher(ent))
        {
            c.GenerateIV();
            byte[] ct;
            using (ICryptoTransform tr = c.CreateEncryptor()) ct = tr.TransformFinalBlock(data, 0, data.Length);
            byte[] o = new byte[4 + 16 + ct.Length + 32];
            o[0] = (byte)'M'; o[1] = (byte)'G'; o[2] = (byte)'P'; o[3] = (byte)'1';
            Buffer.BlockCopy(c.IV, 0, o, 4, 16);
            Buffer.BlockCopy(ct, 0, o, 20, ct.Length);
            byte[] tag;
            using (HMACSHA256 hm = new HMACSHA256(PKey(ent, "mac"))) tag = hm.ComputeHash(o, 0, 20 + ct.Length);
            Buffer.BlockCopy(tag, 0, o, 20 + ct.Length, 32);
            return o;
        }
    }

    static byte[] Unseal(byte[] blob, byte[] ent, out bool legacy)
    {
        legacy = false;
        if (IsPortable(blob))
        {
            int bl = blob.Length - 32;
            byte[] tag;
            using (HMACSHA256 hm = new HMACSHA256(PKey(ent, "mac"))) tag = hm.ComputeHash(blob, 0, bl);
            int diff = 0;
            for (int i = 0; i < 32; i++) diff |= tag[i] ^ blob[bl + i];
            if (diff != 0) throw new CryptographicException("damaged");
            using (RijndaelManaged c = Cipher(ent))
            {
                byte[] iv = new byte[16];
                Buffer.BlockCopy(blob, 4, iv, 0, 16);
                c.IV = iv;
                using (ICryptoTransform tr = c.CreateDecryptor()) return tr.TransformFinalBlock(blob, 20, bl - 20);
            }
        }
        legacy = true;
        return ProtectedData.Unprotect(blob, ent, DataProtectionScope.LocalMachine);
    }

    static byte[] ReadSafe(string path, byte[] ent, out bool legacy)
    {
        try { return Unseal(File.ReadAllBytes(path), ent, out legacy); }
        catch (Exception) { }
        byte[] d = Unseal(File.ReadAllBytes(path + ".bak"), ent, out legacy);
        legacy = true; // main file unreadable: rewrite it from the backup copy
        return d;
    }

    static byte[] EntFor(string fileName)
    {
        string key = fileName == "history.dat" ? "hist" : fileName == "settings.dat" ? "settings" : fileName == "inventory.dat" ? "inv"
            : fileName.StartsWith("d_") && fileName.EndsWith(".dat") ? fileName.Substring(2, fileName.Length - 6) : null;
        return key == null ? null : Encoding.UTF8.GetBytes("mohdaly-glass-" + key + "-v1");
    }

    // rewrite every older (PC-bound) data file in the portable format; unreadable files are left untouched
    void MigrateAll()
    {
        try
        {
            foreach (string f in Directory.GetFiles(dir, "*.dat"))
            {
                string fn = Path.GetFileName(f);
                if (!DataName(fn)) continue;
                byte[] ent = EntFor(fn);
                if (ent == null) continue;
                try
                {
                    byte[] raw = File.ReadAllBytes(f);
                    if (IsPortable(raw)) continue;
                    bool lg;
                    byte[] d = Unseal(raw, ent, out lg);
                    WriteSafe(f, Seal(d, ent));
                }
                catch (Exception) { }
            }
        }
        catch (Exception) { }
    }

    static string Js(string v)
    {
        StringBuilder b = new StringBuilder("\"");
        foreach (char c in v)
        {
            if (c == '"' || c == '\\') { b.Append('\\'); b.Append(c); }
            else if (c < ' ') b.Append(' ');
            else b.Append(c);
        }
        return b.Append('"').ToString();
    }

    static string CleanName(string v)
    {
        if (v == null) v = "";
        foreach (char c in Path.GetInvalidFileNameChars()) v = v.Replace(c, '-');
        v = v.Trim().Trim('.').Trim();
        if (v.Length > 80) v = v.Substring(0, 80);
        return v;
    }

    static double Cm(string v, double def)
    {
        double d;
        if (double.TryParse(v, NumberStyles.Float, CultureInfo.InvariantCulture, out d) && d >= 1 && d <= 60) return d / 2.54;
        return def;
    }

    string DoMaint()
    {
        int n = 0;
        try
        {
            foreach (string f in Directory.GetFiles(Path.GetTempPath(), "mg_*.png"))
            {
                try { if (File.GetLastWriteTimeUtc(f) < DateTime.UtcNow.AddHours(-1)) { File.Delete(f); n++; } } catch (Exception) { }
            }
            foreach (string f in Directory.GetFiles(dir, "*.tmp"))
            {
                try { File.Delete(f); n++; } catch (Exception) { }
            }
        }
        catch (Exception) { }
        try { web.CoreWebView2.Profile.ClearBrowsingDataAsync(CoreWebView2BrowsingDataKinds.DiskCache | CoreWebView2BrowsingDataKinds.CacheStorage); } catch (Exception) { }
        return "{\"ok\":true,\"files\":" + n + "}";
    }

    static string Printers()
    {
        StringBuilder sb = new StringBuilder("[");
        try
        {
            bool first = true;
            foreach (string pn in PrinterSettings.InstalledPrinters)
            {
                if (!first) sb.Append(",");
                first = false;
                sb.Append(Js(pn));
            }
        }
        catch (Exception) { }
        return sb.Append("]").ToString();
    }

    static string FileRev(string path)
    {
        try { return File.Exists(path) ? File.GetLastWriteTimeUtc(path).Ticks.ToString() : "0"; } catch (Exception) { return "0"; }
    }

    static bool BadBackupName(string n)
    {
        if (n == null || n.Length != 15 || n[8] != '-') return true;
        for (int i = 0; i < 15; i++) { if (i == 8) continue; if (n[i] < '0' || n[i] > '9') return true; }
        return false;
    }

    string BackupRoot(string over)
    {
        if (!string.IsNullOrEmpty(over) && Path.IsPathRooted(over)) return over;
        return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "MohdalyBackups");
    }

    string DoBackup(string over)
    {
        MigrateAll();
        string root = BackupRoot(over);
        Directory.CreateDirectory(root);
        string name = DateTime.Now.ToString("yyyyMMdd-HHmmss");
        string dst = Path.Combine(root, name);
        Directory.CreateDirectory(dst);
        int n = 0;
        foreach (string f in Directory.GetFiles(dir, "*.dat"))
        {
            string nm = Path.GetFileName(f);
            if (nm == "app.dat") continue;
            File.Copy(f, Path.Combine(dst, nm), true);
            n++;
        }
        string[] ds = Directory.GetDirectories(root);
        Array.Sort(ds);
        for (int i = 0; i < ds.Length - 30; i++) { try { if (!BadBackupName(Path.GetFileName(ds[i]))) Directory.Delete(ds[i], true); } catch (Exception) { } }
        return "{\"ok\":true,\"name\":\"" + name + "\",\"files\":" + n + "}";
    }

    string ListBackups(string over)
    {
        string root = BackupRoot(over);
        StringBuilder sb = new StringBuilder("{\"ok\":true,\"list\":[");
        if (Directory.Exists(root))
        {
            string[] ds = Directory.GetDirectories(root);
            Array.Sort(ds);
            bool first = true;
            foreach (string d in ds)
            {
                string nm = Path.GetFileName(d);
                if (BadBackupName(nm)) continue;
                if (!first) sb.Append(",");
                first = false;
                sb.Append("\"" + nm + "|" + Directory.GetFiles(d, "*.dat").Length + "\"");
            }
        }
        sb.Append("]}");
        return sb.ToString();
    }

    // ---- single-file backup (.mgbak): "MGBK1" + count + (name, bytes)*; files stay DPAPI-encrypted (this PC only)
    static bool DataName(string nm)
    {
        if (nm == null || nm.Length < 5 || nm.Length > 64 || !nm.EndsWith(".dat") || nm == "app.dat") return false;
        foreach (char c in nm) { if (!((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '_' || c == '.')) return false; }
        return nm.IndexOf("..") < 0;
    }

    static string SubDir(string root, string rel)
    {
        string d = root;
        if (string.IsNullOrEmpty(rel)) return d;
        foreach (string seg in rel.Split('/'))
        {
            string c = CleanName(seg);
            if (c == "" || c == "..") continue;
            d = Path.Combine(d, c);
        }
        return d;
    }

    string MonthList(string over)
    {
        string root = BackupRoot(over);
        StringBuilder sb = new StringBuilder("{\"ok\":true,\"root\":" + Js(root) + ",\"list\":[");
        if (Directory.Exists(root))
        {
            string[] ds = Directory.GetDirectories(root);
            Array.Sort(ds);
            bool first = true;
            foreach (string d in ds)
            {
                string nm = Path.GetFileName(d);
                if (nm.Length < 7 || nm[4] != '-' || !char.IsDigit(nm[0]) || !char.IsDigit(nm[5])) continue;
                int n = 0;
                try { n = Directory.GetFiles(d, "*", SearchOption.AllDirectories).Length; } catch (Exception) { }
                if (!first) sb.Append(",");
                first = false;
                sb.Append("{\"name\":" + Js(nm) + ",\"files\":" + n + ",\"path\":" + Js(d) + "}");
            }
        }
        sb.Append("]}");
        return sb.ToString();
    }

    string BackupFile(string over, string sub)
    {
        DoBackup(over);
        string root = BackupRoot(over);
        string[] ds = Directory.GetDirectories(root);
        Array.Sort(ds);
        string last = null;
        for (int i = ds.Length - 1; i >= 0; i--) { if (!BadBackupName(Path.GetFileName(ds[i]))) { last = ds[i]; break; } }
        if (last == null) return "{\"ok\":false}";
        string nm = Path.GetFileName(last);
        string dest = SubDir(root, sub);
        Directory.CreateDirectory(dest);
        string file = Path.Combine(dest, "Mohdaly-Backup-" + nm + ".mgbak");
        string[] fs = Directory.GetFiles(last, "*.dat");
        using (FileStream st = new FileStream(file, FileMode.Create, FileAccess.Write, FileShare.None, 4096, FileOptions.WriteThrough))
        using (BinaryWriter w = new BinaryWriter(st))
        {
            w.Write(Encoding.ASCII.GetBytes("MGBK1"));
            int n = 0;
            foreach (string f in fs) { if (DataName(Path.GetFileName(f))) n++; }
            w.Write(n);
            foreach (string f in fs)
            {
                string fn = Path.GetFileName(f);
                if (!DataName(fn)) continue;
                byte[] nb = Encoding.UTF8.GetBytes(fn);
                byte[] db = File.ReadAllBytes(f);
                w.Write(nb.Length); w.Write(nb); w.Write(db.Length); w.Write(db);
            }
            w.Flush();
            st.Flush(true);
        }
        return "{\"ok\":true,\"name\":\"" + nm + "\",\"path\":" + Js(file) + "}";
    }

    void DeleteData(string nm)
    {
        foreach (string x in new string[] { nm, nm + ".bak", nm + ".tmp" })
        {
            string p2 = Path.Combine(dir, x);
            try { if (File.Exists(p2)) File.Delete(p2); } catch (Exception) { }
        }
    }

    string RestoreUpload(byte[] body)
    {
        if (body == null || body.Length < 9) return "{\"ok\":false,\"why\":\"file\"}";
        Dictionary<string, byte[]> got = new Dictionary<string, byte[]>();
        using (MemoryStream ms = new MemoryStream(body))
        using (BinaryReader r = new BinaryReader(ms))
        {
            if (Encoding.ASCII.GetString(r.ReadBytes(5)) != "MGBK1") return "{\"ok\":false,\"why\":\"format\"}";
            int n = r.ReadInt32();
            if (n < 1 || n > 5000) return "{\"ok\":false,\"why\":\"format\"}";
            for (int i = 0; i < n; i++)
            {
                int ln = r.ReadInt32();
                if (ln < 1 || ln > 256) return "{\"ok\":false,\"why\":\"format\"}";
                string fn = Encoding.UTF8.GetString(r.ReadBytes(ln));
                int dl = r.ReadInt32();
                if (dl < 0 || dl > 64 * 1024 * 1024 || dl > ms.Length - ms.Position) return "{\"ok\":false,\"why\":\"format\"}";
                byte[] db = r.ReadBytes(dl);
                if (!DataName(fn)) return "{\"ok\":false,\"why\":\"format\"}";
                got[fn] = db;
            }
        }
        // every file must decrypt before anything is replaced (portable backups: any PC; old-format backups: only the PC that made them)
        Dictionary<string, byte[]> plain = new Dictionary<string, byte[]>();
        foreach (KeyValuePair<string, byte[]> kv in got)
        {
            byte[] ent = EntFor(kv.Key);
            if (ent == null) return "{\"ok\":false,\"why\":\"format\"}";
            bool lg;
            try { plain[kv.Key] = Unseal(kv.Value, ent, out lg); }
            catch (Exception) { return IsPortable(kv.Value) ? "{\"ok\":false,\"why\":\"format\"}" : "{\"ok\":false,\"why\":\"machine\"}"; }
        }
        foreach (string f in Directory.GetFiles(dir, "*.dat"))
        {
            string fn = Path.GetFileName(f);
            if (DataName(fn) && !got.ContainsKey(fn)) DeleteData(fn);
        }
        foreach (KeyValuePair<string, byte[]> kv in plain) { DeleteData(kv.Key); WriteSafe(Path.Combine(dir, kv.Key), Seal(kv.Value, EntFor(kv.Key))); }
        return "{\"ok\":true,\"files\":" + got.Count + "}";
    }

    string WipeAll(string over, string bk)
    {
        // only right after a fresh backup: it must exist, hold data files and be at most 15 minutes old
        if (BadBackupName(bk)) return "{\"ok\":false,\"why\":\"backup\"}";
        string src = Path.Combine(BackupRoot(over), bk);
        if (!Directory.Exists(src) || Directory.GetFiles(src, "*.dat").Length == 0) return "{\"ok\":false,\"why\":\"backup\"}";
        DateTime when;
        if (!DateTime.TryParseExact(bk, "yyyyMMdd-HHmmss", CultureInfo.InvariantCulture, DateTimeStyles.None, out when)) return "{\"ok\":false,\"why\":\"backup\"}";
        double age = (DateTime.Now - when).TotalMinutes;
        if (age > 15 || age < -1) return "{\"ok\":false,\"why\":\"old\"}";
        int n = 0;
        foreach (string f in Directory.GetFiles(dir, "*.dat"))
        {
            string fn = Path.GetFileName(f);
            if (!DataName(fn)) continue;
            if (fn == "d_users.dat" || fn == "d_uidx.dat" || fn == "d_core.dat" || fn == "settings.dat") continue;
            DeleteData(fn);
            n++;
        }
        return "{\"ok\":true,\"files\":" + n + "}";
    }

    string DoRestore(string over, string name)
    {
        if (BadBackupName(name)) return "{\"ok\":false}";
        string src = Path.Combine(BackupRoot(over), name);
        if (!Directory.Exists(src)) return "{\"ok\":false}";
        int n = 0;
        foreach (string f in Directory.GetFiles(src, "*.dat"))
        {
            string nm = Path.GetFileName(f);
            if (nm == "app.dat") continue;
            File.Copy(f, Path.Combine(dir, nm), true);
            n++;
        }
        return "{\"ok\":true,\"files\":" + n + "}";
    }

    string RunOcr(byte[] png)
    {
        string tmp = Path.Combine(Path.GetTempPath(), "mg_" + Guid.NewGuid().ToString("N") + ".png");
        try
        {
            string script = Path.Combine(dir, "ocr.ps1");
            if (!File.Exists(script)) return "{\"ok\":false}";
            File.WriteAllBytes(tmp, png);
            ProcessStartInfo psi = new ProcessStartInfo("powershell.exe", "-NoProfile -ExecutionPolicy Bypass -File \"" + script + "\" \"" + tmp + "\"");
            psi.UseShellExecute = false;
            psi.RedirectStandardOutput = true;
            psi.RedirectStandardError = true;
            psi.CreateNoWindow = true;
            psi.StandardOutputEncoding = Encoding.UTF8;
            using (Process p = Process.Start(psi))
            {
                string o = p.StandardOutput.ReadToEnd();
                if (!p.WaitForExit(90000)) { try { p.Kill(); } catch (Exception) { } return "{\"ok\":false}"; }
                return string.IsNullOrEmpty(o) ? "{\"ok\":false}" : o;
            }
        }
        catch (Exception) { return "{\"ok\":false}"; }
        finally { try { File.Delete(tmp); } catch (Exception) { } }
    }

    // ---------------- dual OCR ----------------
    // offline chain: RapidOCR (ONNX) first, Windows OCR when RapidOCR is missing, fails or finds nothing
    static string lastRapidErr = "";

    static string ErrText(Exception ex)
    {
        Exception e = ex is System.Reflection.TargetInvocationException && ex.InnerException != null ? ex.InnerException : ex;
        string m = e.GetType().Name + ": " + e.Message;
        return m.Length > 300 ? m.Substring(0, 300) : m;
    }

    string RunOcrChain(byte[] png)
    {
        string why, err = "";
        string od = Path.Combine(dir, "ocr");
        if (!RapidOcr.FilesPresent(od)) why = "rapid-missing";
        else
        {
            RapidOcr r = RapidOcr.Get(od);
            if (r == null) { why = "rapid-load"; err = RapidOcr.Error ?? ""; }
            else
            {
                try
                {
                    List<RapidOcr.Word> ws;
                    using (MemoryStream ms = new MemoryStream(png))
                    using (Bitmap b0 = new Bitmap(ms))
                    using (Bitmap b = new Bitmap(b0)) ws = r.Read(b);
                    if (ws.Count > 0)
                    {
                        List<object> items = new List<object>();
                        foreach (RapidOcr.Word w in ws)
                        {
                            Dictionary<string, object> it = new Dictionary<string, object>();
                            it["s"] = w.S; it["x"] = w.X; it["y"] = w.Y; it["w"] = w.W; it["h"] = w.H; it["l"] = w.L; it["n"] = w.N; it["c"] = Math.Round(w.C, 3);
                            items.Add(it);
                        }
                        Dictionary<string, object> o = new Dictionary<string, object>();
                        o["ok"] = true; o["engine"] = "rapid"; o["langs"] = new string[] { "ar", "en" }; o["items"] = items;
                        return Json().Serialize(o);
                    }
                    why = "rapid-empty";
                }
                catch (Exception ex) { why = "rapid-error"; err = ErrText(ex); lastRapidErr = DateTime.Now.ToString("yyyy-MM-dd HH:mm") + " " + err; }
            }
        }
        string j = RunOcr(png);
        if (j != null && j.StartsWith("{\"ok\":true")) return "{\"engine\":\"win\",\"why\":" + Js(why) + ",\"err\":" + Js(err) + "," + j.Substring(1);
        return "{\"ok\":false,\"why\":" + Js(why + "+win") + ",\"err\":" + Js(err) + "}";
    }

    static JavaScriptSerializer Json()
    {
        JavaScriptSerializer s = new JavaScriptSerializer();
        s.MaxJsonLength = 64 * 1024 * 1024;
        return s;
    }

    static string AiFail(string why, string msg)
    {
        return "{\"ok\":false,\"engine\":\"gemini\",\"why\":" + Js(why) + ",\"msg\":" + Js(msg ?? "") + "}";
    }

    // the online engine's settings are a normal app data file (Admin page); never part of the app files
    bool AiSettings(out string key, out string model)
    {
        key = ""; model = "gemini-2.5-flash";
        try
        {
            string kf = Path.Combine(dir, "d_aikey.dat");
            if (!File.Exists(kf)) return false;
            bool lg;
            Dictionary<string, object> k = Json().Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(ReadSafe(kf, Encoding.UTF8.GetBytes("mohdaly-glass-aikey-v1"), out lg)));
            object v;
            if (k != null && k.TryGetValue("key", out v) && v != null) key = v.ToString().Trim();
            if (k != null && k.TryGetValue("model", out v) && v != null && v.ToString().Trim() != "") model = v.ToString().Trim();
        }
        catch (Exception) { }
        return key != "";
    }

    const string AiPrompt =
        "You read glass-cutting order sheets from an Egyptian glass and Securit (tempered glass) shop. " +
        "The top table holds: \u0627\u0644\u0641\u0631\u0639 (branch), \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064a\u0644 (client), \u0627\u0644\u062a\u0627\u0631\u064a\u062e (date), \u0646\u0648\u0639 \u0627\u0644\u0632\u062c\u0627\u062c (glass type), \u0627\u0644\u062a\u062e\u0644\u064a\u0639 (fitting), \u0627\u0644\u062a\u062e\u0631\u064a\u0645 (hole size), \u0639\u062f\u062f \u0627\u0644\u0642\u0637\u0639 (piece count), \u0645\u0644\u062d\u0648\u0638\u0629 (notes). " +
        "Below it, each drawn rectangle is ONE glass piece. Colour does not matter (sizes may be red, black or any colour). " +
        "The WIDTH is the number written above or below the rectangle (or just inside its top / bottom edge); the LENGTH is the number written beside its left or right edge (inside near that edge or just outside it). " +
        "When a piece has more than one width or more than one length (slanted / trapezoid pieces, a size on both sides), return the LARGEST width and the LARGEST length. " +
        "Ignore hole positions and diameters and hinge / lock / handle offsets: numbers attached to small circles or arrows inside a piece (e.g. 2.5, 9, 20, 110, 140, 40). " +
        "A smaller rectangle drawn inside a piece (a window / cut-out, \u0634\u0628\u0627\u0643) is a SEPARATE piece: return it as its own row with its own width and length and window = true; its qty equals the qty of the piece it sits in. " +
        "'\u0639\u062f\u062f N' written inside a piece is its quantity N; otherwise qty is 1. The word \u0623\u062c\u0631\u0629 anywhere means agra = true. " +
        "Sizes are centimetres; if the sheet clearly uses millimetres (values mostly above 650) divide by 10; if metres (values like 1.20) multiply by 100. Digits may be Arabic-Indic (\u0660-\u0669). " +
        "glass_type = thickness and type as written (e.g. '10 \u0645\u0645 \u0634\u0641\u0627\u0641'); addons = any of \u062e\u0637\u0648\u0637, \u0644\u0648\u062c\u0648, \u0633\u0627\u062f\u0629, \u0637\u0628\u0627\u0639\u0629 that appear; notes = the \u0645\u0644\u062d\u0648\u0638\u0629 text; piece_count = the first number under \u0639\u062f\u062f \u0627\u0644\u0642\u0637\u0639, or 0; client and date exactly as written. " +
        "Set unsure = true for any row whose numbers you could not read clearly. Never invent rows. List the pieces from left to right, each window right after its piece; return an empty rows array when there are no pieces.";

    static Dictionary<string, object> SProp(string type)
    {
        Dictionary<string, object> d = new Dictionary<string, object>();
        d["type"] = type;
        return d;
    }

    // online engine: Google Gemini API, structured JSON output
    string AiOcr(byte[] img)
    {
        string key, model;
        if (!AiSettings(out key, out model)) return AiFail("nokey", "");
        if (!Regex.IsMatch(model, "^[A-Za-z0-9._\\-]{3,80}$")) return AiFail("model", model);
        string mime = img.Length > 3 && img[0] == 0xFF && img[1] == 0xD8 ? "image/jpeg" : "image/png";

        Dictionary<string, object> row = SProp("OBJECT"), rowP = new Dictionary<string, object>();
        rowP["length_cm"] = SProp("NUMBER"); rowP["width_cm"] = SProp("NUMBER"); rowP["qty"] = SProp("INTEGER"); rowP["note"] = SProp("STRING"); rowP["unsure"] = SProp("BOOLEAN"); rowP["window"] = SProp("BOOLEAN");
        row["properties"] = rowP; row["required"] = new string[] { "length_cm", "width_cm", "qty" };
        Dictionary<string, object> rows = SProp("ARRAY"); rows["items"] = row;
        Dictionary<string, object> addons = SProp("ARRAY"); addons["items"] = SProp("STRING");
        Dictionary<string, object> props = new Dictionary<string, object>();
        props["client"] = SProp("STRING"); props["date"] = SProp("STRING"); props["glass_type"] = SProp("STRING"); props["addons"] = addons;
        props["agra"] = SProp("BOOLEAN"); props["notes"] = SProp("STRING"); props["piece_count"] = SProp("INTEGER"); props["rows"] = rows;
        Dictionary<string, object> schema = SProp("OBJECT"); schema["properties"] = props; schema["required"] = new string[] { "rows" };

        Dictionary<string, object> inl = new Dictionary<string, object>(); inl["mime_type"] = mime; inl["data"] = Convert.ToBase64String(img);
        Dictionary<string, object> p1 = new Dictionary<string, object>(); p1["text"] = AiPrompt;
        Dictionary<string, object> p2 = new Dictionary<string, object>(); p2["inline_data"] = inl;
        Dictionary<string, object> content = new Dictionary<string, object>(); content["role"] = "user"; content["parts"] = new object[] { p1, p2 };
        Dictionary<string, object> gc = new Dictionary<string, object>();
        gc["temperature"] = 0; gc["responseMimeType"] = "application/json"; gc["responseSchema"] = schema;
        if (model.StartsWith("gemini-2.5-flash")) { Dictionary<string, object> th = new Dictionary<string, object>(); th["thinkingBudget"] = 0; gc["thinkingConfig"] = th; }
        Dictionary<string, object> body = new Dictionary<string, object>(); body["contents"] = new object[] { content }; body["generationConfig"] = gc;

        string txt;
        try
        {
            ServicePointManager.SecurityProtocol |= (SecurityProtocolType)3072;
            HttpWebRequest rq = (HttpWebRequest)WebRequest.Create("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent");
            rq.Method = "POST";
            rq.ContentType = "application/json; charset=utf-8";
            rq.Headers["x-goog-api-key"] = key;
            rq.UserAgent = "MohdalyForGlass";
            rq.Timeout = 15000;
            rq.ReadWriteTimeout = 15000;
            byte[] bb = Encoding.UTF8.GetBytes(Json().Serialize(body));
            rq.ContentLength = bb.Length;
            using (Stream s = rq.GetRequestStream()) s.Write(bb, 0, bb.Length);
            using (HttpWebResponse rs = (HttpWebResponse)rq.GetResponse())
            using (StreamReader sr = new StreamReader(rs.GetResponseStream(), Encoding.UTF8)) txt = sr.ReadToEnd();
        }
        catch (WebException ex)
        {
            HttpWebResponse er = ex.Response as HttpWebResponse;
            if (er != null)
            {
                int code = (int)er.StatusCode;
                string msg = "";
                try { using (StreamReader sr = new StreamReader(er.GetResponseStream(), Encoding.UTF8)) msg = sr.ReadToEnd(); } catch (Exception) { }
                if (msg.Length > 300) msg = msg.Substring(0, 300);
                if (code == 429) return AiFail("quota", msg);
                if (code == 401 || code == 403 || (code == 400 && msg.IndexOf("API key", StringComparison.OrdinalIgnoreCase) >= 0)) return AiFail("key", msg);
                if (code == 404) return AiFail("model", model);
                if (code >= 500) return AiFail("server", "HTTP " + code);
                return AiFail("error", "HTTP " + code + " " + msg);
            }
            if (ex.Status == WebExceptionStatus.Timeout) return AiFail("timeout", "");
            if (ex.Status == WebExceptionStatus.NameResolutionFailure || ex.Status == WebExceptionStatus.ConnectFailure || ex.Status == WebExceptionStatus.ProxyNameResolutionFailure || ex.Status == WebExceptionStatus.SendFailure) return AiFail("offline", ex.Status.ToString());
            return AiFail("error", ex.Status.ToString());
        }
        catch (Exception ex) { return AiFail("error", ex.GetType().Name); }

        try
        {
            JavaScriptSerializer js = Json();
            Dictionary<string, object> resp = js.Deserialize<Dictionary<string, object>>(txt);
            object cands;
            if (resp == null || !resp.TryGetValue("candidates", out cands) || !(cands is System.Collections.IList) || ((System.Collections.IList)cands).Count == 0) return AiFail("blocked", "");
            Dictionary<string, object> c0 = ((System.Collections.IList)cands)[0] as Dictionary<string, object>;
            object ct, parts;
            if (c0 == null || !c0.TryGetValue("content", out ct) || !(ct is Dictionary<string, object>) || !((Dictionary<string, object>)ct).TryGetValue("parts", out parts)) return AiFail("bad", "");
            string data = null;
            foreach (object po in (System.Collections.IList)parts)
            {
                Dictionary<string, object> pd = po as Dictionary<string, object>;
                object tx, th;
                if (pd != null && pd.TryGetValue("text", out tx) && !(pd.TryGetValue("thought", out th) && th is bool && (bool)th)) { data = tx as string; break; }
            }
            if (string.IsNullOrEmpty(data)) return AiFail("bad", "");
            object parsed = js.DeserializeObject(data);
            if (!(parsed is Dictionary<string, object>)) return AiFail("bad", "");
            Dictionary<string, object> o = new Dictionary<string, object>();
            o["ok"] = true; o["engine"] = "gemini"; o["model"] = model; o["data"] = parsed;
            return js.Serialize(o);
        }
        catch (Exception) { return AiFail("bad", ""); }
    }

    string OcrStatus()
    {
        string od = Path.Combine(dir, "ocr"), key, model;
        bool files = RapidOcr.FilesPresent(od), ai = AiSettings(out key, out model);
        if (files && RapidOcr.Error == null)
        {
            // warm the offline engine in the background so the first page is fast
            System.Threading.Tasks.Task.Factory.StartNew(delegate () { RapidOcr.Get(od); });
        }
        Dictionary<string, object> o = new Dictionary<string, object>();
        o["ok"] = true; o["rapid"] = files && RapidOcr.Error == null; o["rapidErr"] = files ? (RapidOcr.Error ?? "") : "files"; o["rapidLast"] = lastRapidErr; o["ai"] = ai; o["model"] = model;
        o["win"] = File.Exists(Path.Combine(dir, "ocr.ps1"));
        return Json().Serialize(o);
    }

    void OnResource(object sender, CoreWebView2WebResourceRequestedEventArgs e)
    {
        try
        {
            Uri u = new Uri(e.Request.Uri);
            string name = u.AbsolutePath.TrimStart('/');
            if (name == "") name = "index.html";
            byte[] data = null;
            string ct = "text/html; charset=utf-8";
            string extra = "";
            int code = 200;
            string reason = "OK";
            string method = e.Request.Method;

            if (name == "ocr" || name == "ai-ocr")
            {
                CoreWebView2Deferral def = e.GetDeferral();
                byte[] png = BodyOf(e);
                System.Threading.Tasks.Task.Factory.StartNew(delegate ()
                {
                    string j;
                    try { j = name == "ocr" ? RunOcrChain(png) : AiOcr(png); } catch (Exception) { j = "{\"ok\":false,\"why\":\"error\"}"; }
                    BeginInvoke(new Action(delegate ()
                    {
                        try
                        {
                            e.Response = web.CoreWebView2.Environment.CreateWebResourceResponse(new MemoryStream(Encoding.UTF8.GetBytes(j)), 200, "OK",
                                "Content-Type: application/json; charset=utf-8\r\nCache-Control: no-store");
                        }
                        catch (Exception) { }
                        def.Complete();
                    }));
                });
                return;
            }

            if (name == "ocr-status")
            {
                ct = "application/json; charset=utf-8";
                try { data = Encoding.UTF8.GetBytes(OcrStatus()); } catch (Exception) { data = Encoding.UTF8.GetBytes("{\"ok\":false}"); }
            }
            else if (name == "printers" || name == "maint")
            {
                ct = "application/json; charset=utf-8";
                data = Encoding.UTF8.GetBytes(name == "printers" ? Printers() : DoMaint());
            }
            else if (name == "month-list")
            {
                ct = "application/json; charset=utf-8";
                try { data = Encoding.UTF8.GetBytes(MonthList(Encoding.UTF8.GetString(BodyOf(e)).Trim())); }
                catch (Exception) { data = Encoding.UTF8.GetBytes("{\"ok\":false}"); }
            }
            else if (name == "dircheck")
            {
                ct = "application/json; charset=utf-8";
                data = Encoding.UTF8.GetBytes(DirCheck(Encoding.UTF8.GetString(BodyOf(e)).Trim()));
            }
            else if (name == "backup-file" || name == "backup-upload" || name == "wipe-all")
            {
                ct = "application/json; charset=utf-8";
                byte[] body = BodyOf(e);
                try
                {
                    if (name == "backup-upload") data = Encoding.UTF8.GetBytes(RestoreUpload(body));
                    else
                    {
                        string[] bp2 = Encoding.UTF8.GetString(body).Split('\n');
                        string over2 = bp2.Length > 0 ? bp2[0].Trim() : "";
                        data = Encoding.UTF8.GetBytes(name == "backup-file" ? BackupFile(over2, bp2.Length > 1 ? bp2[1].Trim() : "") : WipeAll(over2, bp2.Length > 1 ? bp2[1].Trim() : ""));
                    }
                }
                catch (Exception) { data = Encoding.UTF8.GetBytes("{\"ok\":false}"); }
            }
            else if (name == "backup-now" || name == "backup-list" || name == "backup-restore")
            {
                ct = "application/json; charset=utf-8";
                string[] bp = Encoding.UTF8.GetString(BodyOf(e)).Split('\n');
                string over = bp.Length > 0 ? bp[0].Trim() : "";
                try
                {
                    data = Encoding.UTF8.GetBytes(name == "backup-now" ? DoBackup(over) : name == "backup-list" ? ListBackups(over) : DoRestore(over, bp.Length > 1 ? bp[1].Trim() : ""));
                }
                catch (Exception) { data = Encoding.UTF8.GetBytes("{\"ok\":false}"); }
            }
            else
            {
                string sf = StoreFile(name);
                if (sf != null)
                {
                    ct = "application/json; charset=utf-8";
                    string hf = Path.Combine(dir, sf);
                    byte[] ent = Encoding.UTF8.GetBytes("mohdaly-glass-" + name + "-v1");
                    string cur = FileRev(hf);
                    if (method == "POST")
                    {
                        string want = "";
                        try { want = e.Request.Headers.GetHeader("X-Rev"); } catch (Exception) { want = ""; }
                        if (!string.IsNullOrEmpty(want) && want != cur)
                        {
                            code = 409; reason = "Conflict";
                            data = Encoding.ASCII.GetBytes("conflict");
                            extra = "\r\nX-Rev: " + cur;
                        }
                        else
                        {
                            byte[] body = BodyOf(e);
                            if (body.Length < 8 * 1024 * 1024)
                            {
                                try { WriteSafe(hf, Seal(body, ent)); }
                                catch (Exception) { code = 500; reason = "Write failed"; }
                            }
                            else { code = 413; reason = "Too large"; }
                            data = Encoding.ASCII.GetBytes(code == 200 ? "ok" : "fail");
                            extra = "\r\nX-Rev: " + FileRev(hf);
                        }
                    }
                    else
                    {
                        bool legacy = false;
                        try
                        {
                            data = ReadSafe(hf, ent, out legacy);
                            if (legacy) { try { WriteSafe(hf, Seal(data, ent)); } catch (Exception) { } }
                        }
                        catch (Exception) { data = Encoding.ASCII.GetBytes(name == "settings" ? "{}" : "[]"); }
                        extra = "\r\nX-Rev: " + FileRev(hf);
                    }
                }
                else if (files.ContainsKey(name))
                {
                    data = files[name];
                    if (name.EndsWith(".js")) ct = "text/javascript; charset=utf-8";
                    else if (name.EndsWith(".png")) ct = "image/png";
                    if (name == "index.html") extra = "\r\nContent-Security-Policy: " + Csp;
                }
            }
            if (data == null) { code = 404; reason = "Not Found"; data = Encoding.ASCII.GetBytes("Not found"); ct = "text/plain"; }
            e.Response = web.CoreWebView2.Environment.CreateWebResourceResponse(
                new MemoryStream(data), code, reason, "Content-Type: " + ct + "\r\nCache-Control: no-store" + extra);
        }
        catch (Exception) { }
    }

    static string StoreFile(string n)
    {
        if (n == "hist") return "history.dat";
        if (n == "settings") return "settings.dat";
        if (n == "inv") return "inventory.dat";
        if (n.Length > 0 && n.Length <= 48)
        {
            foreach (char c in n)
            {
                if (!((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '_')) return null;
            }
            return "d_" + n + ".dat";
        }
        return null;
    }

    void OnClosing(object sender, FormClosingEventArgs e)
    {
        if (closeOk || web == null || web.CoreWebView2 == null) return;
        e.Cancel = true;
        if (closing) return;
        closing = true;
        System.Windows.Forms.Timer t = new System.Windows.Forms.Timer();
        t.Interval = 4000;
        t.Tick += delegate (object s2, EventArgs e2) { t.Stop(); closeOk = true; Close(); };
        t.Start();
        try { web.CoreWebView2.ExecuteScriptAsync("(window.flushAll?window.flushAll():Promise.resolve(true)).then(function(){window.chrome.webview.postMessage('closed-ok')})"); }
        catch (Exception) { closeOk = true; BeginInvoke(new Action(Close)); }
    }

    void OnMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        try
        {
            if (e.Source == null || !e.Source.StartsWith("https://" + Host + "/")) return;
            string m = e.TryGetWebMessageAsString();
            if (m == null) return;
            string[] p = m.Split('|');
            if (m == "closed-ok") { closeOk = true; BeginInvoke(new Action(Close)); return; }
            if (p.Length >= 3 && p[0] == "pdf") ExportPdf(p[1], p[2], p.Length > 3 ? p[3] : "");
            else if (p.Length >= 3 && p[0] == "pickdir") PickDir(p[1], p[2]);
            else if (p.Length >= 4 && p[0] == "lprint") PrintLabels(p[1], p[2], p[3]);
            else if (p.Length >= 4 && p[0] == "pdfsave") SavePdfTo(p[1], p[2], p[3]);
            else if (p.Length >= 7 && p[0] == "pdfarch") SavePdfArch(p[1], p[2], p[3], p[4], p[5], p[6] == "1");
            else if (p.Length >= 3 && p[0] == "notify") Notify(p[1], p[2]);
        }
        catch (Exception) { }
    }

    async void PrintLabels(string printer, string w, string h)
    {
        try
        {
            CoreWebView2PrintSettings ps = web.CoreWebView2.Environment.CreatePrintSettings();
            ps.Orientation = CoreWebView2PrintOrientation.Portrait;
            ps.PageWidth = Cm(w, 3.94);
            ps.PageHeight = Cm(h, 3.94);
            ps.MarginTop = 0; ps.MarginBottom = 0; ps.MarginLeft = 0; ps.MarginRight = 0;
            ps.ShouldPrintBackgrounds = true;
            ps.ShouldPrintHeaderAndFooter = false;
            ps.ScaleFactor = 1.0;
            ps.PrinterName = printer;
            CoreWebView2PrintStatus r = await web.CoreWebView2.PrintAsync(ps);
            web.CoreWebView2.PostWebMessageAsString(r == CoreWebView2PrintStatus.Succeeded ? "lprint-ok" : "lprint-fail");
        }
        catch (Exception)
        {
            try { web.CoreWebView2.PostWebMessageAsString("lprint-fail"); } catch (Exception) { }
        }
    }

    async void SavePdfArch(string orient, string kind, string root, string rel, string file, bool overwrite)
    {
        try
        {
            if (string.IsNullOrEmpty(root) || !Path.IsPathRooted(root)) root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), kind == "ar" ? "MohdalyClients" : "MohdalyBackups");
            string d = SubDir(root, rel);
            Directory.CreateDirectory(d);
            string f = CleanName(file); if (f == "") f = DateTime.Now.ToString("yyyyMMdd-HHmmss");
            string path = Path.Combine(d, f + ".pdf");
            if (!overwrite) { int i = 2; while (File.Exists(path)) { path = Path.Combine(d, f + "-" + i + ".pdf"); i++; } }
            CoreWebView2PrintSettings ps = web.CoreWebView2.Environment.CreatePrintSettings();
            bool land = orient == "landscape";
            ps.Orientation = land ? CoreWebView2PrintOrientation.Landscape : CoreWebView2PrintOrientation.Portrait;
            ps.PageWidth = 8.27; ps.PageHeight = 11.69;
            ps.MarginTop = 0; ps.MarginBottom = 0; ps.MarginLeft = 0; ps.MarginRight = 0;
            ps.ShouldPrintBackgrounds = true;
            ps.ShouldPrintHeaderAndFooter = false;
            bool ok = await web.CoreWebView2.PrintToPdfAsync(path, ps);
            web.CoreWebView2.PostWebMessageAsString(ok ? "pdfarch-ok|" + path : "pdfarch-fail");
        }
        catch (Exception)
        {
            try { web.CoreWebView2.PostWebMessageAsString("pdfarch-fail"); } catch (Exception) { }
        }
    }

    async void SavePdfTo(string root, string client, string file)
    {
        try
        {
            if (string.IsNullOrEmpty(root) || !Path.IsPathRooted(root)) root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "MohdalyClients");
            string c = CleanName(client); if (c == "") c = "client";
            string f = CleanName(file); if (f == "") f = DateTime.Now.ToString("yyyyMMdd-HHmmss");
            string d = Path.Combine(root, c);
            Directory.CreateDirectory(d);
            string path = Path.Combine(d, f + ".pdf");
            int i = 2;
            while (File.Exists(path)) { path = Path.Combine(d, f + "-" + i + ".pdf"); i++; }
            CoreWebView2PrintSettings ps = web.CoreWebView2.Environment.CreatePrintSettings();
            ps.Orientation = CoreWebView2PrintOrientation.Portrait;
            ps.PageWidth = 8.27; ps.PageHeight = 11.69;
            ps.MarginTop = 0; ps.MarginBottom = 0; ps.MarginLeft = 0; ps.MarginRight = 0;
            ps.ShouldPrintBackgrounds = true;
            ps.ShouldPrintHeaderAndFooter = false;
            bool ok = await web.CoreWebView2.PrintToPdfAsync(path, ps);
            web.CoreWebView2.PostWebMessageAsString(ok ? "pdfsave-ok|" + path : "pdfsave-fail");
        }
        catch (Exception)
        {
            try { web.CoreWebView2.PostWebMessageAsString("pdfsave-fail"); } catch (Exception) { }
        }
    }

    void Notify(string title, string body)
    {
        try
        {
            if (tray == null)
            {
                tray = new NotifyIcon();
                tray.Icon = Icon != null ? Icon : SystemIcons.Information;
                tray.Text = "Mohdaly for Glass";
                tray.Visible = true;
                tray.BalloonTipClicked += delegate (object s, EventArgs e) { if (WindowState == FormWindowState.Minimized) WindowState = FormWindowState.Normal; Activate(); };
                FormClosed += delegate (object s, FormClosedEventArgs e) { try { tray.Visible = false; tray.Dispose(); } catch (Exception) { } };
            }
            if (string.IsNullOrEmpty(title)) title = "Mohdaly for Glass";
            if (title.Length > 60) title = title.Substring(0, 60);
            if (body == null) body = "";
            if (body.Length > 250) body = body.Substring(0, 250);
            tray.ShowBalloonTip(6000, title, body.Length > 0 ? body : " ", ToolTipIcon.Info);
        }
        catch (Exception) { }
    }

    void PickDir(string field, string cur)
    {
        try
        {
            using (FolderBrowserDialog d = new FolderBrowserDialog())
            {
                d.ShowNewFolderButton = true;
                if (!string.IsNullOrEmpty(cur) && Directory.Exists(cur)) d.SelectedPath = cur;
                if (d.ShowDialog(this) == DialogResult.OK && !string.IsNullOrEmpty(d.SelectedPath))
                    web.CoreWebView2.PostWebMessageAsString("pickdir-ok|" + field + "|" + d.SelectedPath);
            }
        }
        catch (Exception) { }
    }

    static string DirCheck(string p)
    {
        try
        {
            if (string.IsNullOrEmpty(p) || !Path.IsPathRooted(p)) return "{\"ok\":false}";
            Directory.CreateDirectory(p);
            string f = Path.Combine(p, ".mohdaly-write-test");
            File.WriteAllText(f, "ok");
            File.Delete(f);
            return "{\"ok\":true}";
        }
        catch (Exception) { return "{\"ok\":false}"; }
    }

    async void ExportPdf(string orient, string kind, string folder)
    {
        bool landscape = orient == "landscape";
        double pw = 8.27, ph = 11.69;
        if (orient != null && orient.StartsWith("size:"))
        {
            string[] wh = orient.Substring(5).Split('x');
            if (wh.Length == 2) { pw = Cm(wh[0], pw); ph = Cm(wh[1], ph); landscape = false; }
        }
        try
        {
            SaveFileDialog dlg = new SaveFileDialog();
            dlg.Filter = "PDF (*.pdf)|*.pdf";
            dlg.DefaultExt = "pdf";
            dlg.InitialDirectory = !string.IsNullOrEmpty(folder) && Directory.Exists(folder) ? folder : Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments);
            string label = kind == "inv" ? "Inventory" : kind == "dims" ? "Dimensions" : kind == "acc" ? "Accessories" : kind == "rev" ? "Parsed-Sheet" : kind == "lbl" ? "Labels" : kind == "fac" ? "Factory-Account" : kind == "inv" ? "Invoice" : "Cutting-Plan";
            dlg.FileName = "Mohdaly-" + label + "-" + DateTime.Now.ToString("yyyyMMdd-HHmm") + ".pdf";
            if (dlg.ShowDialog(this) != DialogResult.OK) return;
            CoreWebView2PrintSettings ps = web.CoreWebView2.Environment.CreatePrintSettings();
            ps.Orientation = landscape ? CoreWebView2PrintOrientation.Landscape : CoreWebView2PrintOrientation.Portrait;
            ps.PageWidth = pw;
            ps.PageHeight = ph;
            ps.MarginTop = 0; ps.MarginBottom = 0; ps.MarginLeft = 0; ps.MarginRight = 0;
            ps.ShouldPrintBackgrounds = true;
            ps.ShouldPrintHeaderAndFooter = false;
            bool ok = await web.CoreWebView2.PrintToPdfAsync(dlg.FileName, ps);
            web.CoreWebView2.PostWebMessageAsString(ok ? "pdf-ok" : "pdf-fail");
        }
        catch (Exception)
        {
            try { web.CoreWebView2.PostWebMessageAsString("pdf-fail"); } catch (Exception) { }
        }
    }

    [DllImport("user32.dll")]
    static extern bool SetProcessDPIAware();

    [STAThread]
    public static void Main()
    {
        bool created;
        Mutex mx = new Mutex(true, "Local\\MohdalyForGlassApp", out created);
        if (!created) return;
        try { SetProcessDPIAware(); } catch (Exception) { }
        string dir = AppDomain.CurrentDomain.BaseDirectory;
        Dictionary<string, byte[]> files = new Dictionary<string, byte[]>();
        try
        {
            byte[] blob = File.ReadAllBytes(Path.Combine(dir, "app.dat"));
            byte[] raw;
            if (blob.Length > 4 && blob[0] == (byte)'M' && blob[1] == (byte)'G' && blob[2] == (byte)'A' && blob[3] == (byte)'1')
            {
                raw = new byte[blob.Length - 4];
                Buffer.BlockCopy(blob, 4, raw, 0, raw.Length);
            }
            else raw = ProtectedData.Unprotect(blob, Ent, DataProtectionScope.LocalMachine);
            using (BinaryReader r = new BinaryReader(new MemoryStream(raw)))
            {
                int n = r.ReadInt32();
                for (int i = 0; i < n; i++)
                {
                    string name = r.ReadString();
                    int len = r.ReadInt32();
                    files[name] = r.ReadBytes(len);
                }
            }
        }
        catch (Exception)
        {
            MessageBox.Show("The app files are missing or damaged.\r\nPlease run Setup again (your data is kept).",
                "Mohdaly for Glass", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            return;
        }
        try { string udf = Path.Combine(dir, "webview-data"); if (Directory.Exists(udf)) Directory.Delete(udf, true); } catch (Exception) { }
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new MohdalyGlassForm(dir, files));
        GC.KeepAlive(mx);
    }
}

// ---- Offline OCR: RapidOCR pipeline (PaddleOCR det + rec ONNX models) on ONNX Runtime, called through its C API.
// Pinned to the ONNX Runtime 1.20 C API (ORT_API_VERSION 20). The function table is append-only, so newer DLLs work too.
public sealed class RapidOcr
{
    [DllImport("kernel32", CharSet = CharSet.Unicode, SetLastError = true)]
    static extern IntPtr LoadLibraryExW(string path, IntPtr file, uint flags);
    [DllImport("kernel32", CharSet = CharSet.Ansi, SetLastError = true)]
    static extern IntPtr GetProcAddress(IntPtr mod, string name);

    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnGetApiBase();
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnGetApi(uint version);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnErrMsg(IntPtr status);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate void FnRelease(IntPtr p);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnCreateEnv(int level, [MarshalAs(UnmanagedType.LPStr)] string id, out IntPtr env);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnOut(out IntPtr o);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnSetInt(IntPtr opts, int v);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnCreateSession(IntPtr env, [MarshalAs(UnmanagedType.LPWStr)] string path, IntPtr opts, out IntPtr session);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnMemInfo(int alloc, int mem, out IntPtr info);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnTensor(IntPtr info, IntPtr data, UIntPtr bytes, long[] shape, UIntPtr shapeLen, int type, out IntPtr value);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnRun(IntPtr session, IntPtr runOpts, IntPtr[] inNames, IntPtr[] inputs, UIntPtr inLen, IntPtr[] outNames, UIntPtr outLen, [In, Out] IntPtr[] outputs);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnGetPtr(IntPtr v, out IntPtr o);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnDimsCount(IntPtr info, out UIntPtr n);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnDims(IntPtr info, [Out] long[] dims, UIntPtr n);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnIoName(IntPtr session, UIntPtr idx, IntPtr alloc, out IntPtr name);
    [UnmanagedFunctionPointer(CallingConvention.StdCall)] delegate IntPtr FnFree(IntPtr alloc, IntPtr p);

    static readonly object Gate = new object();
    static RapidOcr inst;
    static string loadErr;

    public static string Error { get { return loadErr; } }

    // null when the offline engine cannot be used (files missing, DLL or VC++ runtime missing, ...)
    public static RapidOcr Get(string ocrDir)
    {
        lock (Gate)
        {
            if (inst != null) return inst;
            if (loadErr != null) return null;
            try { inst = new RapidOcr(ocrDir); }
            catch (Exception ex) { loadErr = ex.Message; inst = null; }
            return inst;
        }
    }

    public static bool FilesPresent(string ocrDir)
    {
        foreach (string f in new string[] { "onnxruntime.dll", "det.onnx", "ar_rec.onnx", "ar_dict.txt", "en_rec.onnx", "en_dict.txt" })
            if (!File.Exists(Path.Combine(ocrDir, f))) return false;
        return true;
    }

    IntPtr api, env, mem, alloc;
    FnErrMsg errMsg; FnRelease relStatus, relValue, relInfo;
    FnTensor mkTensor; FnRun run; FnGetPtr tensorData, typeShape; FnDimsCount dimsCount; FnDims dims;
    Model det, recAr, recEn;
    string[] dictAr, dictEn;

    sealed class Model { public IntPtr S; public IntPtr In, Out; }

    T Fn<T>(int i) where T : class
    {
        return Marshal.GetDelegateForFunctionPointer(Marshal.ReadIntPtr(api, i * IntPtr.Size), typeof(T)) as T;
    }

    void Ok(IntPtr st)
    {
        if (st == IntPtr.Zero) return;
        string m = Marshal.PtrToStringAnsi(errMsg(st));
        relStatus(st);
        throw new Exception("onnxruntime: " + m);
    }

    RapidOcr(string d)
    {
        if (!FilesPresent(d)) throw new Exception("files missing");
        // ONNX Runtime 1.20 needs the Visual C++ 2015-2022 runtime 14.40 or newer; an older one can crash the process
        string vc = Path.Combine(Environment.SystemDirectory, "msvcp140.dll");
        if (!File.Exists(vc)) throw new Exception("Visual C++ runtime missing");
        FileVersionInfo fv = FileVersionInfo.GetVersionInfo(vc);
        if (fv.FileMajorPart < 14 || (fv.FileMajorPart == 14 && fv.FileMinorPart < 40)) throw new Exception("Visual C++ runtime too old (" + fv.FileVersion + ")");
        IntPtr h = LoadLibraryExW(Path.Combine(d, "onnxruntime.dll"), IntPtr.Zero, 0x8);
        if (h == IntPtr.Zero) throw new Exception("onnxruntime.dll could not be loaded (error " + Marshal.GetLastWin32Error() + "; Visual C++ runtime missing?)");
        IntPtr gb = GetProcAddress(h, "OrtGetApiBase");
        if (gb == IntPtr.Zero) throw new Exception("OrtGetApiBase not found");
        IntPtr bas = ((FnGetApiBase)Marshal.GetDelegateForFunctionPointer(gb, typeof(FnGetApiBase)))();
        FnGetApi getApi = (FnGetApi)Marshal.GetDelegateForFunctionPointer(Marshal.ReadIntPtr(bas, 0), typeof(FnGetApi));
        api = getApi(20);
        if (api == IntPtr.Zero) throw new Exception("onnxruntime API 20 not available");
        errMsg = Fn<FnErrMsg>(2); relStatus = Fn<FnRelease>(93); relValue = Fn<FnRelease>(96); relInfo = Fn<FnRelease>(99);
        mkTensor = Fn<FnTensor>(49); run = Fn<FnRun>(9); tensorData = Fn<FnGetPtr>(51); typeShape = Fn<FnGetPtr>(65);
        dimsCount = Fn<FnDimsCount>(61); dims = Fn<FnDims>(62);
        Ok(Fn<FnCreateEnv>(3)(3, "mohdaly", out env));
        Ok(Fn<FnMemInfo>(69)(1, 0, out mem));
        Ok(Fn<FnOut>(78)(out alloc));
        det = Load(Path.Combine(d, "det.onnx"));
        recAr = Load(Path.Combine(d, "ar_rec.onnx"));
        recEn = Load(Path.Combine(d, "en_rec.onnx"));
        dictAr = Dict(Path.Combine(d, "ar_dict.txt"));
        dictEn = Dict(Path.Combine(d, "en_dict.txt"));
    }

    static string[] Dict(string p)
    {
        List<string> l = new List<string>();
        foreach (string s in File.ReadAllLines(p, Encoding.UTF8)) l.Add(s.TrimEnd('\r', '\n'));
        while (l.Count > 0 && l[l.Count - 1] == "") l.RemoveAt(l.Count - 1);
        return l.ToArray();
    }

    Model Load(string path)
    {
        IntPtr opts;
        Ok(Fn<FnOut>(10)(out opts));
        try
        {
            Ok(Fn<FnSetInt>(24)(opts, Math.Max(1, Math.Min(4, Environment.ProcessorCount))));
            Ok(Fn<FnSetInt>(23)(opts, 99));
            Model m = new Model();
            Ok(Fn<FnCreateSession>(7)(env, path, opts, out m.S));
            Ok(Fn<FnIoName>(36)(m.S, UIntPtr.Zero, alloc, out m.In));
            Ok(Fn<FnIoName>(37)(m.S, UIntPtr.Zero, alloc, out m.Out));
            return m;
        }
        finally { Fn<FnRelease>(100)(opts); }
    }

    // runs one model on a float tensor [1,3,h,w]; returns the output data and its shape
    float[] Infer(Model m, float[] input, int h, int w, out long[] shape)
    {
        GCHandle gh = GCHandle.Alloc(input, GCHandleType.Pinned);
        IntPtr inVal = IntPtr.Zero;
        IntPtr[] outs = new IntPtr[1];
        try
        {
            long[] sh = new long[] { 1, 3, h, w };
            Ok(mkTensor(mem, gh.AddrOfPinnedObject(), new UIntPtr((ulong)input.Length * 4), sh, new UIntPtr(4), 1, out inVal));
            Ok(run(m.S, IntPtr.Zero, new IntPtr[] { m.In }, new IntPtr[] { inVal }, new UIntPtr(1), new IntPtr[] { m.Out }, new UIntPtr(1), outs));
            IntPtr info;
            Ok(typeShape(outs[0], out info));
            UIntPtr n;
            Ok(dimsCount(info, out n));
            shape = new long[(int)n.ToUInt32()];
            Ok(dims(info, shape, n));
            relInfo(info);
            long total = 1;
            foreach (long x in shape) total *= x;
            IntPtr p;
            Ok(tensorData(outs[0], out p));
            float[] r = new float[total];
            Marshal.Copy(p, r, 0, (int)total);
            return r;
        }
        finally
        {
            if (inVal != IntPtr.Zero) relValue(inVal);
            if (outs[0] != IntPtr.Zero) relValue(outs[0]);
            gh.Free();
        }
    }

    static byte[] Pixels(Bitmap b, out int stride)
    {
        Rectangle r = new Rectangle(0, 0, b.Width, b.Height);
        BitmapData bd = b.LockBits(r, ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
        try
        {
            stride = bd.Stride;
            byte[] px = new byte[bd.Stride * b.Height];
            Marshal.Copy(bd.Scan0, px, 0, px.Length);
            return px;
        }
        finally { b.UnlockBits(bd); }
    }

    static Bitmap Resize(Bitmap src, Rectangle from, int w, int h, int rot)
    {
        Bitmap o = new Bitmap(w, h, PixelFormat.Format24bppRgb);
        using (Graphics g = Graphics.FromImage(o))
        {
            g.Clear(Color.White);
            g.InterpolationMode = InterpolationMode.HighQualityBilinear;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            if (rot == 0) g.DrawImage(src, new Rectangle(0, 0, w, h), from, GraphicsUnit.Pixel);
            else
            {
                // rotated crop: draw the source region rotated by +/-90 degrees into a w x h box
                g.TranslateTransform(w / 2f, h / 2f);
                g.RotateTransform(rot);
                g.DrawImage(src, new Rectangle(-h / 2, -w / 2, h, w), from, GraphicsUnit.Pixel);
            }
        }
        return o;
    }

    public sealed class Word { public string S, L; public float X, Y, W, H; public int N; public float C; }

    public List<Word> Read(Bitmap img)
    {
        lock (Gate)
        {
            List<Rectangle> boxes = Columns(Detect(img));
            List<Word> words = new List<Word>();
            int line = 0;
            foreach (Rectangle bx in boxes)
            {
                string lang; float conf;
                string s = Recognize(img, bx, out lang, out conf);
                if (s == null) continue;
                // smart clean-up: keep numbers apart from Arabic words ("3\u0642\u0637\u0639" -> "3 \u0642\u0637\u0639", "10\u0645\u0645" -> "10 \u0645\u0645")
                s = Regex.Replace(s, @"(\d)([\u0621-\u064A])", "$1 $2");
                s = Regex.Replace(s, @"([\u0621-\u064A])(\d)", "$1 $2");
                s = Regex.Replace(s, @"\s+", " ").Trim();
                if (s.Length == 0 || conf < 0.5f) continue;
                line++;
                Split(words, s, bx, lang, line, conf);
            }
            return words;
        }
    }

    // DBNet text detection: probability map -> connected components -> expanded boxes in source pixels
    List<Rectangle> Detect(Bitmap img)
    {
        int W = img.Width, H = img.Height;
        float r = 1f;
        int mx = Math.Max(W, H), mn = Math.Min(W, H);
        if (mn < 736) r = 736f / mn;
        if (mx * r > 1920) r = 1920f / mx;
        int rw = Math.Max(32, (int)Math.Round(W * r / 32.0) * 32), rh = Math.Max(32, (int)Math.Round(H * r / 32.0) * 32);
        float[] t = new float[3 * rw * rh];
        using (Bitmap b = Resize(img, new Rectangle(0, 0, W, H), rw, rh, 0))
        {
            int st;
            byte[] px = Pixels(b, out st);
            float[] mean = { 0.485f, 0.456f, 0.406f }, sd = { 0.229f, 0.224f, 0.225f };
            int plane = rw * rh;
            for (int y = 0; y < rh; y++)
                for (int x = 0; x < rw; x++)
                {
                    int o = y * st + x * 3, i = y * rw + x;
                    for (int c = 0; c < 3; c++) t[c * plane + i] = (px[o + c] / 255f - mean[c]) / sd[c];
                }
        }
        long[] shape;
        float[] p = Infer(det, t, rh, rw, out shape);
        int ph = (int)shape[shape.Length - 2], pw = (int)shape[shape.Length - 1];
        bool[] seen = new bool[ph * pw];
        List<Rectangle> res = new List<Rectangle>();
        int[] q = new int[ph * pw];
        float sx = (float)W / pw, sy = (float)H / ph;
        for (int s0 = 0; s0 < ph * pw; s0++)
        {
            if (seen[s0] || p[s0] <= 0.3f) continue;
            int qh = 0, qt = 0, x0 = pw, y0 = ph, x1 = -1, y1 = -1, n = 0;
            double sum = 0;
            q[qt++] = s0; seen[s0] = true;
            while (qh < qt)
            {
                int k = q[qh++], ky = k / pw, kx = k % pw;
                n++; sum += p[k];
                if (kx < x0) x0 = kx; if (kx > x1) x1 = kx; if (ky < y0) y0 = ky; if (ky > y1) y1 = ky;
                if (kx > 0) { int z = k - 1; if (!seen[z] && p[z] > 0.3f) { seen[z] = true; q[qt++] = z; } }
                if (kx < pw - 1) { int z = k + 1; if (!seen[z] && p[z] > 0.3f) { seen[z] = true; q[qt++] = z; } }
                if (ky > 0) { int z = k - pw; if (!seen[z] && p[z] > 0.3f) { seen[z] = true; q[qt++] = z; } }
                if (ky < ph - 1) { int z = k + pw; if (!seen[z] && p[z] > 0.3f) { seen[z] = true; q[qt++] = z; } }
            }
            int bw = x1 - x0 + 1, bh = y1 - y0 + 1;
            if (Math.Min(bw, bh) < 3 || sum / n < 0.5) continue;
            double d = (double)bw * bh * 1.6 / (2.0 * (bw + bh));
            double fx0 = (x0 - d) * sx, fy0 = (y0 - d) * sy, fx1 = (x1 + 1 + d) * sx, fy1 = (y1 + 1 + d) * sy;
            int ix0 = Math.Max(0, (int)fx0), iy0 = Math.Max(0, (int)fy0), ix1 = Math.Min(W, (int)Math.Ceiling(fx1)), iy1 = Math.Min(H, (int)Math.Ceiling(fy1));
            if (ix1 - ix0 >= 4 && iy1 - iy0 >= 4) res.Add(new Rectangle(ix0, iy0, ix1 - ix0, iy1 - iy0));
        }
        res.Sort(delegate (Rectangle a, Rectangle b) { int c = a.Y.CompareTo(b.Y); return c != 0 ? c : a.X.CompareTo(b.X); });
        return res;
    }

    // vertical numbers (written along a side) come out of detection as a column of short boxes: offer them joined
    static List<Rectangle> Columns(List<Rectangle> boxes)
    {
        List<Rectangle> joined = new List<Rectangle>();
        bool[] used = new bool[boxes.Count];
        for (int i = 0; i < boxes.Count; i++)
        {
            if (used[i] || boxes[i].Height > boxes[i].Width * 1.6) continue;
            Rectangle cur = boxes[i];
            List<int> mem = new List<int>();
            mem.Add(i);
            for (int j = i + 1; j < boxes.Count; j++)
            {
                Rectangle b = boxes[j];
                if (used[j] || b.Height > b.Width * 1.6) continue;
                int ov = Math.Min(cur.Right, b.Right) - Math.Max(cur.X, b.X), gap = b.Y - cur.Bottom, mw = Math.Max(cur.Width, b.Width);
                if (ov >= 0.6 * Math.Min(cur.Width, b.Width) && gap >= -cur.Height / 2 && gap <= 0.6 * mw && Math.Abs(cur.Width - b.Width) <= 0.6 * mw)
                { cur = Rectangle.Union(cur, b); mem.Add(j); }
            }
            if (mem.Count > 1 && cur.Height >= cur.Width * 1.5) { foreach (int k in mem) used[k] = true; joined.Add(cur); }
        }
        List<Rectangle> rest = new List<Rectangle>();
        for (int i = 0; i < boxes.Count; i++) if (!used[i]) rest.Add(boxes[i]);
        rest.AddRange(joined);
        return rest;
    }

    string Recognize(Bitmap img, Rectangle bx, out string lang, out float conf)
    {
        int[] rots = bx.Height >= bx.Width * 1.5 ? new int[] { -90, 90 } : new int[] { 0 };
        string best = null; lang = "en"; conf = 0;
        foreach (int rot in rots)
        {
            float ce; string se = Rec(recEn, dictEn, img, bx, rot, false, out ce);
            float ca; string sa = Rec(recAr, dictAr, img, bx, rot, true, out ca);
            int arLet = sa == null ? 0 : Regex.Matches(sa, "[\u0621-\u064a]").Count;
            bool enNum = se != null && Regex.IsMatch(se.Trim(), @"^[0-9xX*.,/ +\-=:()\u00d7]+$") && Regex.IsMatch(se, @"\d");
            string pick = se, pl = "en"; float pc = ce;
            if (enNum && ce >= 0.8f)
            {
                // a clean number: keep it, unless the Arabic reading holds a real word too ("2 \u0639\u062f\u062f") -> merge both
                if (arLet >= 2 && ca >= 0.5f) { pick = MergeNum(sa, se); pc = Math.Min(ca, ce); pl = "ar"; }
            }
            else if (sa != null && (se == null || (arLet > 0 && ca >= ce - 0.1f) || ca > ce))
            {
                pick = sa; pc = ca; pl = arLet > 0 ? "ar" : "en";
                // the Arabic reading dropped the number the English reading saw -> add it back
                if (arLet > 0 && se != null && !Regex.IsMatch(sa, @"\d"))
                {
                    MatchCollection mn = Regex.Matches(se, @"\d+(?:\.\d+)?");
                    if (mn.Count == 1) pick = sa.Trim() + " " + mn[0].Value;
                }
            }
            if (pick != null && pc > conf) { best = pick; conf = pc; lang = pl; }
        }
        return best;
    }

    // Arabic text with its first number replaced by (or completed with) the number read by the English model
    static string MergeNum(string ar, string en)
    {
        string num = Regex.Match(en, @"\d+(?:\.\d+)?").Value;
        if (num == "") return ar;
        Regex rn = new Regex(@"\d+(?:\.\d+)?");
        if (rn.IsMatch(ar)) return rn.Replace(ar, num, 1);
        return (ar.Trim() + " " + num).Trim();
    }

    string Rec(Model m, string[] dict, Bitmap img, Rectangle bx, int rot, bool reverse, out float conf)
    {
        conf = 0;
        const int H = 48;
        int sw = rot == 0 ? bx.Width : bx.Height, sh = rot == 0 ? bx.Height : bx.Width;
        int w = Math.Max(8, Math.Min(2400, (int)Math.Ceiling(H * (double)sw / Math.Max(1, sh))));
        int tw = Math.Max(w, 320);
        float[] t = new float[3 * H * tw];
        using (Bitmap b = Resize(img, bx, w, H, rot))
        {
            int st;
            byte[] px = Pixels(b, out st);
            int plane = H * tw;
            for (int y = 0; y < H; y++)
                for (int x = 0; x < w; x++)
                {
                    int o = y * st + x * 3, i = y * tw + x;
                    for (int c = 0; c < 3; c++) t[c * plane + i] = (px[o + c] / 255f - 0.5f) / 0.5f;
                }
        }
        long[] shape;
        float[] p = Infer(m, t, H, tw, out shape);
        int T = (int)shape[1], C = (int)shape[2];
        bool space = C == dict.Length + 2;
        StringBuilder sb = new StringBuilder();
        int last = 0; double sum = 0; int n = 0;
        for (int i = 0; i < T; i++)
        {
            int bi = 0; float bv = p[i * C];
            for (int c = 1; c < C; c++) { float v = p[i * C + c]; if (v > bv) { bv = v; bi = c; } }
            if (bi != 0 && bi != last)
            {
                string ch = bi - 1 < dict.Length ? dict[bi - 1] : (space ? " " : "");
                sb.Append(ch); sum += bv; n++;
            }
            last = bi;
        }
        if (n == 0) return null;
        conf = (float)(sum / n);
        string s = sb.ToString();
        if (reverse && Regex.IsMatch(s, "[\u0600-\u06ff]")) s = ArReverse(s);
        return s;
    }

    // PaddleOCR's pred_reverse: the Arabic model reads right-to-left text in visual order
    static string ArReverse(string s)
    {
        List<string> parts = new List<string>();
        StringBuilder cur = new StringBuilder();
        foreach (char c in s)
        {
            if (Regex.IsMatch(c.ToString(), "[a-zA-Z0-9 :*./%+-]")) cur.Append(c);
            else { if (cur.Length > 0) { parts.Add(cur.ToString()); cur.Length = 0; } parts.Add(c.ToString()); }
        }
        if (cur.Length > 0) parts.Add(cur.ToString());
        parts.Reverse();
        // inside a kept left-to-right run, spaces / colons at the edges belong to the other side in reading order
        for (int i = 0; i < parts.Count; i++)
        {
            string r = parts[i];
            if (r.Length < 2) continue;
            Match m = Regex.Match(r, "^([ :]*)(.*?)([ :]*)$");
            if (m.Groups[2].Length == 0) { char[] cs = r.ToCharArray(); Array.Reverse(cs); parts[i] = new string(cs); }
            else
            {
                char[] a1 = m.Groups[1].Value.ToCharArray(), a3 = m.Groups[3].Value.ToCharArray();
                Array.Reverse(a1); Array.Reverse(a3);
                parts[i] = new string(a3) + m.Groups[2].Value + new string(a1);
            }
        }
        return string.Join("", parts.ToArray());
    }

    // one detected line -> word boxes (Windows OCR returns words, the sketch reader works on words)
    static void Split(List<Word> outp, string s, Rectangle bx, string lang, int line, float conf)
    {
        string[] toks = Regex.Split(s, "\\s+");
        int total = 0;
        foreach (string tk in toks) total += tk.Length;
        int gaps = Math.Max(0, toks.Length - 1);
        double unit = bx.Width / (double)Math.Max(1, total + gaps);
        bool rtl = lang == "ar";
        double pos = 0;
        foreach (string tk in toks)
        {
            if (tk.Length == 0) continue;
            double ww = tk.Length * unit;
            double x = rtl ? bx.Right - pos - ww : bx.X + pos;
            Word w = new Word();
            w.S = tk; w.L = lang; w.N = line; w.C = conf;
            w.X = (float)Math.Round(x, 1); w.Y = bx.Y; w.W = (float)Math.Round(ww, 1); w.H = bx.Height;
            outp.Add(w);
            pos += ww + unit;
        }
    }
}
'@
Write-Host 'Building the app...'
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
try { Build-App $true } catch {
  Write-Host 'Could not embed the icon in the program, building without it...'
  Build-App $false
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
