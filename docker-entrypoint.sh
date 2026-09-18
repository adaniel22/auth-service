#!/bin/sh
set -e

echo "Running migrations..."
npm run migration:prod

echo "Running seeders..."
npm run seed:prod

echo "Starting application..."
exec node dist/src/main.js