#!/usr/bin/env bash

set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
PORT="3000"

cd "$DIR"

echo "Clearing port $PORT..."
PIDS="$(lsof -ti tcp:"$PORT" || true)"

if [[ -n "$PIDS" ]]; then
  kill -9 $PIDS 2>/dev/null || true
  sleep 1
fi

echo "Starting app on http://localhost:$PORT"
npm run dev -- --port "$PORT" &
APP_PID=$!

cleanup() {
  echo ""
  echo "Shutting down..."
  kill "$APP_PID" 2>/dev/null || true
  wait "$APP_PID" 2>/dev/null || true
}

trap cleanup INT TERM

echo ""
echo "======================================="
echo "  App -> http://localhost:$PORT"
echo "  Press Ctrl+C to stop"
echo "======================================="

wait "$APP_PID"