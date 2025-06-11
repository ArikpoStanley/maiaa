#!/usr/bin/env sh
set -e

# 1) Generate /data/db.json if it doesn’t exist yet (e.g. first run)
if [ ! -f /data/db.json ]; then
  echo "➡️  Generating seed data"
  node /app/seed.js
fi

# 2) Launch the API
echo "🚀 Starting json-server on port $PORT"
exec node /app/server.js
