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

$extra = [ordered]@{}

$cs = @'
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Printing;
using System.Globalization;
using System.IO;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Threading;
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

            if (name == "ocr")
            {
                CoreWebView2Deferral def = e.GetDeferral();
                byte[] png = BodyOf(e);
                System.Threading.Tasks.Task.Factory.StartNew(delegate ()
                {
                    string j = RunOcr(png);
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

            if (name == "printers" || name == "maint")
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
'@
Write-Host 'Building the app...'
$refs = @('System.dll','System.Drawing.dll','System.Windows.Forms.dll','System.Security.dll',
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
