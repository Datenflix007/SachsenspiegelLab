#!/usr/bin/env bash
# SachsenspiegelLab starten (macOS/Linux): Ollama + Modell prüfen, Webserver starten, Browser öffnen.
#
#   ./start.sh                     lokal (http://localhost:8000)
#   ./start.sh --github            GitHub Page mit lokalem Ollama
#   ./start.sh --modell ministral-3:3b --port 8080
#   ./start.sh --ohne-ollama       nur WebLLM im Browser (WebGPU nötig)
set -euo pipefail
cd "$(dirname "$0")"

ZIEL=lokal; MODELL=gemma4:e2b; PORT=8000; OHNE=0
while [ $# -gt 0 ]; do
  case "$1" in
    --github) ZIEL=github ;;
    --modell) MODELL="$2"; shift ;;
    --port) PORT="$2"; shift ;;
    --ohne-ollama) OHNE=1 ;;
    -h|--help) sed -n 2,8p "$0"; exit 0 ;;
    *) echo "Unbekannte Option: $1"; exit 2 ;;
  esac
  shift
done

OLLAMA=http://localhost:11434
ORIGINS="https://datenflix007.github.io,http://localhost:*,http://127.0.0.1:*"
GITHUB=https://datenflix007.github.io/SachsenspiegelLab/
PIDS=()
cleanup() { for p in "${PIDS[@]:-}"; do [ -n "$p" ] && kill "$p" 2>/dev/null || true; done; }
trap cleanup EXIT

open_url() { if command -v open >/dev/null; then open "$1"; elif command -v xdg-open >/dev/null; then xdg-open "$1"; else echo "Bitte öffnen: $1"; fi; }
ollama_up() { curl -fsS "$OLLAMA/api/tags" >/dev/null 2>&1; }
origin_ok() { curl -fsS -D - -o /dev/null -H "Origin: $1" "$OLLAMA/api/tags" 2>/dev/null | grep -qi '^access-control-allow-origin'; }
start_ollama() {
  OLLAMA_ORIGINS="$ORIGINS" ollama serve >/dev/null 2>&1 & PIDS+=($!)
  for _ in $(seq 30); do ollama_up && return 0; sleep 0.5; done
  echo "Ollama ließ sich nicht starten."; exit 1
}

echo "SachsenspiegelLab – Fragen an den Sachsenspiegel"
if [ "$OHNE" = 0 ]; then
  echo; echo "==> Ollama prüfen"
  if ! command -v ollama >/dev/null; then
    read -r -p "    Ollama ist nicht installiert. Jetzt installieren? (J/n) " a
    if [ -z "$a" ] || [[ "$a" =~ ^[jJyY] ]]; then
      if [ "$(uname)" = Darwin ] && command -v brew >/dev/null; then brew install ollama; else curl -fsSL https://ollama.com/install.sh | sh; fi
    else
      OHNE=1; echo "    Weiter ohne Ollama (WebLLM im Browser)."
    fi
  fi
fi
if [ "$OHNE" = 0 ]; then
  NEED="http://localhost:$PORT"; [ "$ZIEL" = github ] && NEED="https://datenflix007.github.io"
  if ollama_up; then
    if origin_ok "$NEED"; then echo "    Ollama läuft und erlaubt $NEED."
    else
      read -r -p "    Ollama läuft ohne Freigabe für $NEED. Neu starten? (J/n) " a
      if [ -z "$a" ] || [[ "$a" =~ ^[jJyY] ]]; then pkill -f "ollama serve" || true; pkill -x Ollama || true; sleep 1; start_ollama; fi
    fi
  else
    start_ollama; echo "    Ollama gestartet (OLLAMA_ORIGINS=$ORIGINS)."
  fi
  echo; echo "==> Sprachmodell $MODELL"
  if curl -fsS "$OLLAMA/api/tags" | grep -q "\"name\":\"$MODELL\""; then echo "    bereits installiert."
  else echo "    wird einmalig heruntergeladen …"; ollama pull "$MODELL"; fi
fi

Q=""; [ "$OHNE" = 0 ] && Q="?backend=ollama&model=$MODELL"
if [ "$ZIEL" = github ]; then
  URL="$GITHUB#fragen$Q"
  echo; echo "==> Öffne $URL"
  echo "    Hinweis: Der Browser fragt evtl. nach Zugriff auf das lokale Netzwerk – erlauben."
  open_url "$URL"
  [ ${#PIDS[@]} -gt 0 ] && read -r -p "Ollama läuft. Enter beendet es wieder. "
else
  echo; echo "==> Webserver auf Port $PORT"
  if command -v python3 >/dev/null; then python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 & PIDS+=($!)
  else node scripts/serve.mjs "$PORT" >/dev/null 2>&1 & PIDS+=($!); fi
  sleep 1
  URL="http://localhost:$PORT/#fragen$Q"
  echo "==> Öffne $URL"; open_url "$URL"
  read -r -p "Läuft. Enter beendet Webserver und (falls gestartet) Ollama. "
fi
