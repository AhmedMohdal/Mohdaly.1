param([string]$img)
# Windows built-in OCR. Runs the Arabic engine (if the Arabic OCR language is installed) and the English engine,
# returns every word with its box. Output is pure ASCII JSON (non-ASCII escaped as \uXXXX) so Arabic text can never
# be damaged by the console code page.
$ErrorActionPreference = 'Stop'
function AsciiJson([string]$s) { return [regex]::Replace($s, '[^\x00-\x7F]', { param($m) '\u{0:x4}' -f [int][char]$m.Value }) }
try {
  Add-Type -AssemblyName System.Runtime.WindowsRuntime
  $null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
  $null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
  $null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Foundation, ContentType = WindowsRuntime]
  $null = [Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime]
  $asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
  function Await($op, $type) { $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(-1) | Out-Null; $t.Result }
  $file = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($img)) ([Windows.Storage.StorageFile])
  $stream = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $dec = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bmp = Await ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $engines = @()
  foreach ($set in @(@('ar', @('ar', 'ar-EG', 'ar-SA')), @('en', @('en-US', 'en-GB', 'en')))) {
    foreach ($tag in $set[1]) {
      try {
        $lang = [Windows.Globalization.Language]::new($tag)
        if ([Windows.Media.Ocr.OcrEngine]::IsLanguageSupported($lang)) { $e = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($lang); if ($e) { $engines += , @($set[0], $e); break } }
      } catch { }
    }
  }
  if ($engines.Count -eq 0) { $e = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages(); if ($e) { $engines += , @('user', $e) } }
  $items = @(); $langs = @()
  foreach ($pair in $engines) {
    $tag = $pair[0]; $eng = $pair[1]; $langs += $tag
    $res = Await ($eng.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
    $ln = 0
    foreach ($l in $res.Lines) {
      $ln++
      foreach ($w in $l.Words) { $r = $w.BoundingRect; $items += [pscustomobject]@{ s = $w.Text; x = [math]::Round($r.X, 1); y = [math]::Round($r.Y, 1); w = [math]::Round($r.Width, 1); h = [math]::Round($r.Height, 1); l = $tag; n = $ln } }
    }
  }
  $out = [pscustomobject]@{ ok = $true; langs = @($langs); items = @($items) }
  AsciiJson ($out | ConvertTo-Json -Depth 4 -Compress)
} catch { '{"ok":false}' }
