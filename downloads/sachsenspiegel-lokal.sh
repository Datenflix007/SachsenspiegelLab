#!/usr/bin/env bash
# ======================================================================
#  SachsenspiegelLab – lokales Sprachmodell starten (macOS und Linux)
#
#  Installiert bei Bedarf Ollama (https://ollama.com) und das Sprachmodell,
#  startet Ollama mit Freigabe für die SachsenspiegelLab-Seite und öffnet die
#  Seite „Fragen“. Fragen und Antworten bleiben auf diesem Rechner.
#
#  Aufruf im Terminal:   bash ~/Downloads/sachsenspiegel-lokal.sh
#  Optional mit Modell:  bash ~/Downloads/sachsenspiegel-lokal.sh gemma3:12b
# ======================================================================
set -euo pipefail

SEITE="https://datenflix007.github.io/SachsenspiegelLab/"
ORIGINS="https://datenflix007.github.io,http://localhost:*,http://127.0.0.1:*"
OLLAMA_URL="http://localhost:11434"
KLEIN="gemma4:e2b"
GROSS="gemma3:12b"
MODELL="${1:-}"
PID=""

open_url() { if command -v open >/dev/null; then open "$1"; elif command -v xdg-open >/dev/null; then xdg-open "$1" >/dev/null 2>&1; else echo "Bitte im Browser öffnen: $1"; fi; }
laeuft() { curl -fsS -m 3 "$OLLAMA_URL/api/tags" >/dev/null 2>&1; }
frei() { curl -fsS -m 3 -D - -o /dev/null -H "Origin: https://datenflix007.github.io" "$OLLAMA_URL/api/tags" 2>/dev/null | grep -qi '^access-control-allow-origin'; }
frage() { local a; read -r -p "  $1 " a </dev/tty || a=""; echo "$a"; }

echo
echo "  SachsenspiegelLab – Fragen an den Sachsenspiegel mit lokalem Sprachmodell"
echo "  ------------------------------------------------------------------------"
echo

if [ -z "$MODELL" ]; then
  echo "  Welches Sprachmodell?"
  echo "    [1] $KLEIN   schnell, ca. 5 GB Download, ab ca. 6 GB Grafikspeicher (Standard)"
  echo "    [2] $GROSS   genauer, ca. 8 GB Download, ab ca. 12 GB Grafik-/Arbeitsspeicher (Apple Silicon: 16 GB RAM)"
  [ "$(frage 'Auswahl [1/2, Enter = 1]:')" = "2" ] && MODELL="$GROSS" || MODELL="$KLEIN"
fi
echo "  Modell: $MODELL"

# ---------- Ollama vorhanden? ----------
if ! command -v ollama >/dev/null; then
  echo
  echo "  Ollama ist nicht installiert."
  a="$(frage 'Jetzt installieren? [J/n]:')"
  if [[ "$a" =~ ^[nN] ]]; then open_url "https://ollama.com/download"; exit 1; fi
  if [ "$(uname)" = "Darwin" ]; then
    if command -v brew >/dev/null; then brew install ollama
    else echo "  Bitte die Ollama-App von https://ollama.com/download installieren und das Skript erneut starten."; open_url "https://ollama.com/download"; exit 1; fi
  else
    curl -fsSL https://ollama.com/install.sh | sh
  fi
fi

# ---------- Ollama mit Freigabe für die Seite ----------
if laeuft && ! frei; then
  echo
  echo "  Ollama läuft bereits, erlaubt der Seite aber keinen Zugriff (OLLAMA_ORIGINS)."
  a="$(frage 'Ollama jetzt mit Freigabe neu starten? [J/n]:')"
  if [[ "$a" =~ ^[nN] ]]; then echo "  Ohne Freigabe kann die Seite Ollama nicht erreichen. Abbruch."; exit 1; fi
  if [ "$(uname)" = "Darwin" ]; then osascript -e 'quit app "Ollama"' 2>/dev/null || true; fi
  pkill -f "ollama serve" 2>/dev/null || true
  if command -v systemctl >/dev/null && systemctl is-active --quiet ollama 2>/dev/null; then
    echo "  Hinweis: Ollama läuft als Systemdienst. Dauerhafte Freigabe: sudo systemctl edit ollama →"
    echo "  [Service] Environment=\"OLLAMA_ORIGINS=$ORIGINS\" und danach sudo systemctl restart ollama."
    sudo systemctl stop ollama || true
  fi
  sleep 2
fi
if ! laeuft; then
  echo "  Starte Ollama …"
  OLLAMA_ORIGINS="$ORIGINS" nohup ollama serve >/tmp/sachsenspiegel-ollama.log 2>&1 &
  PID=$!
  for _ in $(seq 30); do laeuft && break; sleep 1; done
  laeuft || { echo "  Ollama ließ sich nicht starten (Log: /tmp/sachsenspiegel-ollama.log)."; exit 1; }
fi

# ---------- Modell laden (einmalig) ----------
if ! ollama list | awk '{print $1}' | grep -qx "$MODELL"; then
  echo
  echo "  Lade das Modell $MODELL (einmalig, kann einige Minuten dauern) …"
  ollama pull "$MODELL"
fi

# ---------- Seite öffnen ----------
URL="${SEITE}#fragen?backend=ollama&model=${MODELL}"
echo
echo "  Öffne $URL"
echo "  Hinweis: Der Browser fragt evtl., ob die Seite auf Geräte im lokalen Netzwerk zugreifen darf – bitte erlauben."
open_url "$URL"
if [ -n "$PID" ]; then
  echo
  read -r -p "  Ollama läuft. Enter beendet es wieder. " _ </dev/tty || true
  kill "$PID" 2>/dev/null || true
fi
