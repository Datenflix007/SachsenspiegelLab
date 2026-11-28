@echo off
rem SachsenspiegelLab starten (Doppelklick). Optionen siehe start.ps1, z. B.:
rem   start.cmd -Ziel github
rem   start.cmd -Modell ministral-3:3b
rem   start.cmd -OhneOllama
rem   start.cmd -Kuration -OhneOllama   (Kurationsmodus, Node nötig)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start.ps1" %*
if errorlevel 1 pause
