<#
.SYNOPSIS
  Startet das SachsenspiegelLab zum Fragen-Stellen – lokal oder über die GitHub Page – mit lokalem Sprachmodell (Ollama).

.DESCRIPTION
  1. prüft Ollama (bietet die Installation per winget an, falls es fehlt)
  2. startet Ollama so, dass die Webseite es ansprechen darf (OLLAMA_ORIGINS)
  3. lädt das Sprachmodell, falls es noch nicht installiert ist (einmalig)
  4. startet einen lokalen Webserver (nur bei -Ziel lokal)
  5. öffnet die Seite „Fragen“ im Browser, bereits mit Ollama verbunden

  Ohne Ollama (-OhneOllama) nutzt die Seite WebLLM direkt im Browser (WebGPU nötig).

.PARAMETER Ziel
  lokal  (Standard) – diese Arbeitskopie über http://localhost:<Port>
  github – die veröffentlichte Seite https://datenflix007.github.io/SachsenspiegelLab/

.PARAMETER Kuration
  Startet den Dev-Server mit Kurationsmodus (Node nötig) und öffnet Ldr. I 1 im Kurationsmodus.

.PARAMETER KeinBrowser
  Browser nicht automatisch öffnen (nur Adresse anzeigen).

.EXAMPLE
  .\start.ps1
  .\start.ps1 -Ziel github
  .\start.ps1 -Modell ministral-3:3b -Port 8080
  .\start.ps1 -OhneOllama
#>
param(
  [ValidateSet("lokal", "github")] [string]$Ziel = "lokal",
  [string]$Modell = "gemma4:e2b",
  [int]$Port = 8000,
  [switch]$OhneOllama,
  [switch]$KeinBrowser,
  [switch]$Kuration,
  [string]$Frage = ""
)

$ErrorActionPreference = "Stop"
$Root = $PSScriptRoot
$OllamaUrl = "http://localhost:11434"
$GithubUrl = "https://datenflix007.github.io/SachsenspiegelLab/"
# Herkünfte, die Ollama ansprechen dürfen (lokaler Server und GitHub Page)
$Origins = "https://datenflix007.github.io,http://localhost:*,http://127.0.0.1:*"
$startedOllama = $null
$startedServer = $null

function Write-Step($t) { Write-Host "`n==> $t" -ForegroundColor Cyan }
function Write-Ok($t) { Write-Host "    $t" -ForegroundColor Green }
function Write-Warn2($t) { Write-Host "    $t" -ForegroundColor Yellow }

function Test-Ollama {
  try { Invoke-RestMethod "$OllamaUrl/api/tags" -TimeoutSec 3 | Out-Null; return $true } catch { return $false }
}

function Test-OllamaOrigin($origin) {
  # Antwortet Ollama auf eine Anfrage mit diesem Origin mit passendem CORS-Header?
  try {
    $r = Invoke-WebRequest "$OllamaUrl/api/tags" -Headers @{ Origin = $origin } -UseBasicParsing -TimeoutSec 3
    return [bool]$r.Headers["Access-Control-Allow-Origin"]
  } catch { return $false }
}

function Start-OllamaServe {
  $env:OLLAMA_ORIGINS = $Origins
  $p = Start-Process -FilePath "ollama" -ArgumentList "serve" -WindowStyle Hidden -PassThru
  for ($i = 0; $i -lt 30 -and -not (Test-Ollama); $i++) { Start-Sleep -Milliseconds 500 }
  if (-not (Test-Ollama)) { throw "Ollama ließ sich nicht starten." }
  return $p
}

try {
  Write-Host "SachsenspiegelLab – Fragen an den Sachsenspiegel" -ForegroundColor White

  # ---------- Ollama ----------
  if (-not $OhneOllama) {
    Write-Step "Ollama prüfen"
    if (-not (Get-Command ollama -ErrorAction SilentlyContinue)) {
      Write-Warn2 "Ollama ist nicht installiert."
      $a = Read-Host "    Jetzt mit winget installieren? (J/n)"
      if ($a -eq "" -or $a -match "^[jJyY]") {
        winget install --id Ollama.Ollama -e --accept-source-agreements --accept-package-agreements
        $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
        if (-not (Get-Command ollama -ErrorAction SilentlyContinue)) { throw "Ollama wurde installiert, ist aber noch nicht im PATH. Bitte dieses Fenster schließen und start.cmd erneut ausführen." }
      } else {
        Write-Warn2 "Ohne Ollama weiter: die Seite nutzt dann WebLLM im Browser (WebGPU nötig)."
        $OhneOllama = $true
      }
    }
  }

  if (-not $OhneOllama) {
    $needOrigin = if ($Ziel -eq "github") { "https://datenflix007.github.io" } else { "http://localhost:$Port" }
    if (Test-Ollama) {
      if (Test-OllamaOrigin $needOrigin) {
        Write-Ok "Ollama läuft bereits und erlaubt Zugriffe von $needOrigin."
      } else {
        Write-Warn2 "Ollama läuft, erlaubt aber keine Zugriffe von $needOrigin (OLLAMA_ORIGINS)."
        $a = Read-Host "    Ollama jetzt mit passender Einstellung neu starten? (J/n)"
        if ($a -eq "" -or $a -match "^[jJyY]") {
          Get-Process -Name "ollama app", "ollama" -ErrorAction SilentlyContinue | Stop-Process -Force
          Start-Sleep -Seconds 1
          $startedOllama = Start-OllamaServe
          Write-Ok "Ollama neu gestartet (OLLAMA_ORIGINS=$Origins)."
        } else {
          Write-Warn2 "Die Seite kann Ollama dann evtl. nicht erreichen."
        }
      }
    } else {
      $startedOllama = Start-OllamaServe
      Write-Ok "Ollama gestartet (OLLAMA_ORIGINS=$Origins)."
    }

    Write-Step "Sprachmodell $Modell"
    $have = (Invoke-RestMethod "$OllamaUrl/api/tags").models | ForEach-Object { $_.name }
    if ($have -contains $Modell -or $have -contains "$($Modell):latest") {
      Write-Ok "bereits installiert."
    } else {
      Write-Warn2 "nicht installiert – wird jetzt einmalig heruntergeladen (gemma4:e2b ca. 4,6 GB)."
      & ollama pull $Modell
      if ($LASTEXITCODE -ne 0) { throw "ollama pull $Modell ist fehlgeschlagen." }
      Write-Ok "installiert."
    }
  }

  # ---------- Webserver (lokal) ----------
  $query = if ($OhneOllama) { "" } else { "?backend=ollama&model=$([uri]::EscapeDataString($Modell))" }
  if ($Frage) { $query += $(if ($query) { "&" } else { "?" }) + "q=$([uri]::EscapeDataString($Frage))" }

  if ($Kuration) {
    $node = Get-Command node -ErrorAction SilentlyContinue
    if (-not $node) { throw "Für den Kurationsmodus wird Node.js benötigt (https://nodejs.org)." }
    Write-Step "Dev-Server mit Kurationsmodus auf Port $Port"
    $startedServer = Start-Process -FilePath $node.Source -ArgumentList "scripts/dev-server.mjs", "$Port" -WorkingDirectory $Root -WindowStyle Hidden -PassThru
    Start-Sleep -Milliseconds 800
    $url = "http://localhost:$Port/#article/lr-i-1?kuration=1"
    Write-Step "Öffne $url"
    if (-not $KeinBrowser) { Start-Process $url }
    Write-Host "`nLäuft. Enter beendet den Dev-Server$(if ($startedOllama) { ' und Ollama' })." -ForegroundColor White
    Read-Host | Out-Null
  } elseif ($Ziel -eq "github") {
    $url = "$GithubUrl#fragen$query"
    Write-Step "Öffne die GitHub Page"
    Write-Host "    $url"
    Write-Warn2 "Hinweis: Der Browser fragt evtl., ob die Seite auf Geräte im lokalen Netzwerk zugreifen darf – erlauben (für Ollama auf diesem Rechner)."
    Write-Warn2 "Die Fragen-Seite ist auf der GitHub Page erst nach dem Zusammenführen des Branches in main verfügbar."
    if (-not $KeinBrowser) { Start-Process $url }
    if ($startedOllama) {
      Write-Host "`nOllama läuft im Hintergrund. Enter beendet Ollama wieder." -ForegroundColor White
      Read-Host | Out-Null
    }
  } else {
    Write-Step "Lokaler Webserver auf Port $Port"
    $url = "http://localhost:$Port/#fragen$query"
    $py = Get-Command python -ErrorAction SilentlyContinue
    if (-not $py) { $py = Get-Command py -ErrorAction SilentlyContinue }
    $node = Get-Command node -ErrorAction SilentlyContinue
    if ($py) {
      $startedServer = Start-Process -FilePath $py.Source -ArgumentList "-m", "http.server", "$Port", "--bind", "127.0.0.1" -WorkingDirectory $Root -WindowStyle Hidden -PassThru
      Write-Ok "Python-Webserver gestartet."
    } elseif ($node) {
      $startedServer = Start-Process -FilePath $node.Source -ArgumentList "scripts/serve.mjs", "$Port" -WorkingDirectory $Root -WindowStyle Hidden -PassThru
      Write-Ok "Node-Webserver gestartet."
    } else {
      Write-Ok "Weder Python noch Node gefunden – nutze den eingebauten PowerShell-Webserver."
    }
    Start-Sleep -Milliseconds 800
    Write-Step "Öffne $url"
    if (-not $KeinBrowser) { Start-Process $url }

    if ($startedServer) {
      Write-Host "`nLäuft. Enter beendet Webserver$(if ($startedOllama) { ' und Ollama' })." -ForegroundColor White
      Read-Host | Out-Null
    } else {
      # Minimaler statischer Webserver ohne Abhängigkeiten (Strg+C beendet)
      $types = @{ ".html" = "text/html; charset=utf-8"; ".js" = "text/javascript; charset=utf-8"; ".mjs" = "text/javascript; charset=utf-8"; ".css" = "text/css; charset=utf-8";
        ".json" = "application/json; charset=utf-8"; ".jsonld" = "application/ld+json; charset=utf-8"; ".ttl" = "text/turtle; charset=utf-8"; ".md" = "text/markdown; charset=utf-8";
        ".svg" = "image/svg+xml"; ".png" = "image/png"; ".jpg" = "image/jpeg"; ".bin" = "application/octet-stream"; ".wasm" = "application/wasm"; ".yaml" = "text/yaml; charset=utf-8" }
      $listener = New-Object System.Net.HttpListener
      $listener.Prefixes.Add("http://localhost:$Port/")
      $listener.Start()
      Write-Host "`nWebserver läuft (Strg+C beendet)." -ForegroundColor White
      $rootFull = [IO.Path]::GetFullPath($Root).TrimEnd("\") + "\"
      while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
        if ($rel -eq "") { $rel = "index.html" }
        $path = [IO.Path]::GetFullPath((Join-Path $rootFull $rel))
        if ($path.StartsWith($rootFull) -and (Test-Path $path -PathType Leaf)) {
          $bytes = [IO.File]::ReadAllBytes($path)
          $ext = [IO.Path]::GetExtension($path).ToLower()
          $ctx.Response.ContentType = $(if ($types[$ext]) { $types[$ext] } else { "application/octet-stream" })
          $ctx.Response.ContentLength64 = $bytes.Length
          $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
          $ctx.Response.StatusCode = 404
        }
        $ctx.Response.Close()
      }
    }
  }
} catch {
  Write-Host "`nFehler: $($_.Exception.Message)" -ForegroundColor Red
  exit 1
} finally {
  if ($startedServer -and -not $startedServer.HasExited) { Stop-Process -Id $startedServer.Id -Force -ErrorAction SilentlyContinue }
  if ($startedOllama -and -not $startedOllama.HasExited) { Stop-Process -Id $startedOllama.Id -Force -ErrorAction SilentlyContinue }
}
