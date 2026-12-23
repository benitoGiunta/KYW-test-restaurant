#!/usr/bin/env bash
# Sert dist/ (racine) en local pour les contrôles de gabarits (chantier A, v2 de portfolio-creation, 23/12/2026).
# Usage : scripts/serve-gabarit.sh <port>        → démarre (idempotent : ne fait rien si le port répond déjà)
#         scripts/serve-gabarit.sh stop <port>   → arrête le serveur lancé par ce script
# PID dans .serve-<port>.pid (racine du dépôt), journal dans .logs/serve-<port>.log.
# Serveur : .claude/skills/awwwards/scripts/serve.mjs (URL propres, 404.html, types MIME).
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
usage() { echo "usage : scripts/serve-gabarit.sh <port> | stop <port>" >&2; exit 2; }
[ $# -ge 1 ] || usage

repond() { curl -s -o /dev/null --max-time 2 "http://127.0.0.1:$1/" ; }

if [ "$1" = "stop" ]; then
  [ $# -ge 2 ] || usage
  port="$2"; pidf="$ROOT/.serve-$port.pid"
  if [ -f "$pidf" ]; then
    pid="$(cat "$pidf")"
    kill "$pid" 2>/dev/null && echo "serveur $port arrêté (pid $pid)" || echo "serveur $port déjà arrêté"
    rm -f "$pidf"
  else
    echo "aucun PID pour le port $port (.serve-$port.pid absent)"
  fi
  exit 0
fi

port="$1"; pidf="$ROOT/.serve-$port.pid"
case "$port" in ''|*[!0-9]*) usage ;; esac
if repond "$port"; then
  echo "port $port déjà servi ($( [ -f "$pidf" ] && echo "pid $(cat "$pidf")" || echo 'serveur externe'))"
  exit 0
fi
mkdir -p "$ROOT/.logs"
nohup node "$ROOT/.claude/skills/awwwards/scripts/serve.mjs" "$ROOT/dist" --port "$port" >"$ROOT/.logs/serve-$port.log" 2>&1 &
echo $! >"$pidf"
for _ in $(seq 1 30); do repond "$port" && { echo "dist/ servi sur http://127.0.0.1:$port/ (pid $(cat "$pidf"))"; exit 0; }; sleep 0.3; done
echo "le serveur ne répond pas sur $port (voir .logs/serve-$port.log)" >&2
exit 1
