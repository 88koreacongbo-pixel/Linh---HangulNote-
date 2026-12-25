param(
  [int]$Port = 8765
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://localhost:$Port/")
$Listener.Start()

Write-Host "HangulNote dang chay tai: http://localhost:$Port/" -ForegroundColor Cyan
Write-Host "Nhan Ctrl+C de dung server." -ForegroundColor Yellow

$MimeTypes = @{
  ".html"        = "text/html; charset=utf-8"
  ".js"          = "application/javascript; charset=utf-8"
  ".mjs"         = "application/javascript; charset=utf-8"
  ".css"         = "text/css; charset=utf-8"
  ".json"        = "application/json; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
  ".svg"         = "image/svg+xml"
  ".png"         = "image/png"
  ".jpg"         = "image/jpeg"
  ".ico"         = "image/x-icon"
  ".srt"         = "text/plain; charset=utf-8"
}

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $Request = $Context.Request
    $Response = $Context.Response

    $RelPath = [System.Uri]::UnescapeDataString($Request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrWhiteSpace($RelPath)) { $RelPath = "index.html" }

    $SafePath = Join-Path $Root ($RelPath -replace '/', '\')
    $FullRoot = [System.IO.Path]::GetFullPath($Root)
    $FullTarget = [System.IO.Path]::GetFullPath($SafePath)

    if (-not $FullTarget.StartsWith($FullRoot)) {
      $Response.StatusCode = 403
      $Response.Close()
      continue
    }

    if (Test-Path $FullTarget -PathType Container) {
      $FullTarget = Join-Path $FullTarget "index.html"
    }

    if (Test-Path $FullTarget -PathType Leaf) {
      $Ext = [System.IO.Path]::GetExtension($FullTarget).ToLower()
      $Response.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
      $Response.AddHeader("Cache-Control", "no-cache")
      $Bytes = [System.IO.File]::ReadAllBytes($FullTarget)
      $Response.ContentLength64 = $Bytes.Length
      $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      $Response.StatusCode = 200
    } else {
      $Response.StatusCode = 404
      $Msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $Response.OutputStream.Write($Msg, 0, $Msg.Length)
    }
    $Response.Close()
  }
} finally {
  $Listener.Stop()
}
