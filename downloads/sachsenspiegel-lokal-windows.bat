@echo off
rem ======================================================================
rem  SachsenspiegelLab - lokales Sprachmodell starten (Windows)
rem
rem  Installiert bei Bedarf Ollama (https://ollama.com) und das Sprachmodell,
rem  startet Ollama mit Freigabe fuer die SachsenspiegelLab-Seite und oeffnet
rem  die Seite "Fragen". Es wird nichts hochgeladen: Fragen und Antworten
rem  bleiben auf diesem Rechner.
rem
rem  Aufruf: Doppelklick. Optional:  sachsenspiegel-lokal-windows.bat gemma3:12b
rem ======================================================================
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title SachsenspiegelLab - lokales Sprachmodell

set "SEITE=https://datenflix007.github.io/SachsenspiegelLab/"
set "ORIGINS=https://datenflix007.github.io,http://localhost:*,http://127.0.0.1:*"
set "KLEIN=gemma4:e2b"
set "GROSS=gemma3:12b"
set "MODELL=%~1"

echo.
echo  SachsenspiegelLab - Fragen an den Sachsenspiegel mit lokalem Sprachmodell
echo  ------------------------------------------------------------------------
echo.

rem ---------- Modell waehlen ----------
if "%MODELL%"=="" (
  echo  Welches Sprachmodell?
  echo    [1] %KLEIN%   schnell, ca. 5 GB Download, ab ca. 6 GB Grafikspeicher  ^(Standard^)
  echo    [2] %GROSS%   genauer, ca. 8 GB Download, ab ca. 12 GB Grafikspeicher
  echo.
  set /p "WAHL=  Auswahl [1/2, Enter = 1]: "
  if "!WAHL!"=="2" (set "MODELL=%GROSS%") else (set "MODELL=%KLEIN%")
)
echo.
echo  Modell: %MODELL%

rem ---------- Ollama vorhanden? ----------
where ollama >nul 2>nul
if errorlevel 1 (
  if exist "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" set "PATH=%PATH%;%LOCALAPPDATA%\Programs\Ollama"
)
where ollama >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Ollama ist nicht installiert.
  set /p "JA=  Jetzt mit winget installieren? [J/n]: "
  if /i "!JA!"=="n" (
    echo  Bitte Ollama von https://ollama.com/download installieren und dieses Skript erneut starten.
    start "" "https://ollama.com/download"
    pause
    exit /b 1
  )
  winget install --id Ollama.Ollama -e --accept-source-agreements --accept-package-agreements
  set "PATH=%PATH%;%LOCALAPPDATA%\Programs\Ollama"
  where ollama >nul 2>nul
  if errorlevel 1 (
    echo  Installation abgeschlossen, Ollama ist aber noch nicht auffindbar.
    echo  Bitte dieses Fenster schliessen und das Skript erneut starten.
    pause
    exit /b 1
  )
)

rem ---------- Laeuft Ollama mit Freigabe fuer die Seite? ----------
set "LAEUFT="
set "FREI="
curl -s -m 3 -o nul http://localhost:11434/api/tags && set "LAEUFT=1"
if defined LAEUFT (
  curl -s -m 3 -D - -o nul -H "Origin: https://datenflix007.github.io" http://localhost:11434/api/tags | findstr /i "Access-Control-Allow-Origin" >nul && set "FREI=1"
)
if defined LAEUFT if not defined FREI (
  echo.
  echo  Ollama laeuft bereits, erlaubt der Seite aber keinen Zugriff ^(OLLAMA_ORIGINS^).
  set /p "NEU=  Ollama jetzt mit Freigabe neu starten? [J/n]: "
  if /i not "!NEU!"=="n" (
    taskkill /im "ollama app.exe" /f >nul 2>nul
    taskkill /im ollama.exe /f >nul 2>nul
    timeout /t 2 /nobreak >nul
    set "LAEUFT="
  ) else (
    echo  Ohne Freigabe kann die Seite Ollama nicht erreichen. Abbruch.
    pause
    exit /b 1
  )
)
if not defined LAEUFT (
  set /p "DAUER=  Freigabe dauerhaft speichern, damit auch die Ollama-App die Seite zulaesst? [j/N]: "
  if /i "!DAUER!"=="j" setx OLLAMA_ORIGINS "%ORIGINS%" >nul && echo  OLLAMA_ORIGINS dauerhaft gesetzt.
  echo  Starte Ollama ...
  set "OLLAMA_ORIGINS=%ORIGINS%"
  start "Ollama (SachsenspiegelLab) - Fenster offen lassen" /min ollama serve
  for /l %%i in (1,1,30) do (
    curl -s -m 2 -o nul http://localhost:11434/api/tags && goto :laeuft
    timeout /t 1 /nobreak >nul
  )
  echo  Ollama liess sich nicht starten.
  pause
  exit /b 1
)
:laeuft

rem ---------- Modell laden (einmalig) ----------
ollama list | findstr /b /c:"%MODELL% " >nul
if errorlevel 1 (
  echo.
  echo  Lade das Modell %MODELL% ^(einmalig, kann einige Minuten dauern^) ...
  ollama pull %MODELL%
  if errorlevel 1 (
    echo  Download fehlgeschlagen.
    pause
    exit /b 1
  )
)

rem ---------- Seite oeffnen ----------
echo.
echo  Oeffne %SEITE%#fragen
echo  Hinweis: Der Browser fragt evtl., ob die Seite auf Geraete im lokalen Netzwerk zugreifen darf - bitte erlauben.
start "" "%SEITE%#fragen?backend=ollama&model=%MODELL%"
echo.
echo  Fertig. Ollama laeuft im minimierten Fenster "Ollama (SachsenspiegelLab)" weiter.
echo  Zum Beenden jenes Fenster schliessen. Dieses Fenster kann jetzt geschlossen werden.
echo.
pause
